/** @format */
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useEnvironment } from '@xernerx/providers';
import type { DaemonMetrics } from './types';

export type SocketState = 'idle' | 'connecting' | 'connected' | 'offline';

interface PendingRpc {
	resolve: (val: any) => void;
	reject: (err: Error) => void;
	timer: ReturnType<typeof setTimeout>;
}

export interface StreamPacket {
	streamId: string;
	chunk?: string;
	ended?: boolean;
	exitCode?: number;
	error?: string;
}

export function useDaemonSocket(nodeId: string | null | undefined, enabled = true) {
	const { getEnvUrl, isReady } = useEnvironment();
	const [status, setStatus] = useState<SocketState>('idle');
	const [metrics, setMetrics] = useState<DaemonMetrics | null>(null);
	const [projectsRoot, setProjectsRoot] = useState<string>('/var/lib/xernerx-hosting/projects');
	const [lastError, setLastError] = useState<string | null>(null);

	const wsRef = useRef<WebSocket | null>(null);
	const pendingRef = useRef<Map<string, PendingRpc>>(new Map());
	const streamListenersRef = useRef<Set<(pkt: StreamPacket) => void>>(new Set());
	const attemptRef = useRef(0);
	const reconnectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	const cleanupSocket = useCallback(() => {
		if (reconnectTimerRef.current) {
			clearTimeout(reconnectTimerRef.current);
			reconnectTimerRef.current = null;
		}
		if (wsRef.current) {
			wsRef.current.onopen = null;
			wsRef.current.onmessage = null;
			wsRef.current.onerror = null;
			wsRef.current.onclose = null;
			try {
				wsRef.current.close();
			} catch {}
			wsRef.current = null;
		}
		for (const [, req] of pendingRef.current) {
			clearTimeout(req.timer);
			req.reject(new Error('Daemon connection closed'));
		}
		pendingRef.current.clear();
	}, []);

	const connect = useCallback(async () => {
		if (!nodeId || !enabled || !isReady) {
			cleanupSocket();
			setStatus('idle');
			setMetrics(null);
			return;
		}

		cleanupSocket();
		setStatus('connecting');
		setLastError(null);

		try {
			const res = await fetch(getEnvUrl(`https://api.xernerx.com/secure/panel/nodes/${encodeURIComponent(nodeId)}`), {
				method: 'POST',
				credentials: 'include',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ action: 'ticket' }),
			});
			const data = await res.json().catch(() => null);
			if (!res.ok || !data?.wsUrl) {
				setStatus('offline');
				setLastError(data?.error || 'Could not mint daemon ticket');
				return;
			}

			const socket = new WebSocket(data.wsUrl);
			wsRef.current = socket;

			socket.onopen = () => {
				attemptRef.current = 0;
				setStatus('connected');
				setLastError(null);
			};

			socket.onmessage = (event) => {
				let msg: any = null;
				try {
					msg = JSON.parse(String(event.data || ''));
				} catch {
					return;
				}
				if (!msg || typeof msg !== 'object') return;

				if (msg.type === 'hello') {
					if (typeof msg.capabilities?.projectsRoot === 'string' && msg.capabilities.projectsRoot) {
						setProjectsRoot(msg.capabilities.projectsRoot);
					}
					return;
				}

				if (msg.type === 'rpc_result' && msg.id && pendingRef.current.has(String(msg.id))) {
					const pending = pendingRef.current.get(String(msg.id))!;
					pendingRef.current.delete(String(msg.id));
					clearTimeout(pending.timer);
					if (msg.ok === false || msg.error) {
						pending.reject(new Error(typeof msg.error === 'string' ? msg.error : 'Daemon RPC error'));
					} else {
						pending.resolve(msg.result);
					}
					return;
				}

				if (msg.type === 'metrics') {
					const snap = msg.snapshot || msg.data || msg;
					setMetrics({
						cpuPercent: Number(snap.cpuPercent ?? 0),
						memUsedBytes: Number(snap.memoryUsedBytes ?? snap.memUsedBytes ?? 0),
						memTotalBytes: Number(snap.memoryTotalBytes ?? snap.memTotalBytes ?? 1),
						diskUsedBytes: Number(snap.diskUsedBytes ?? 0),
						diskTotalBytes: Number(snap.diskTotalBytes ?? 1),
						uptimeSeconds: snap.uptimeSeconds !== undefined ? Number(snap.uptimeSeconds) : undefined,
						containersRunning: snap.containersRunning !== undefined ? Number(snap.containersRunning) : undefined,
					});
					return;
				}

				if (msg.type === 'stream_data' && msg.streamId) {
					for (const fn of streamListenersRef.current) {
						fn({ streamId: String(msg.streamId), chunk: String(msg.chunk ?? '') });
					}
					return;
				}

				if (msg.type === 'stream_end' && msg.streamId) {
					for (const fn of streamListenersRef.current) {
						fn({
							streamId: String(msg.streamId),
							ended: true,
							exitCode: msg.exitCode !== undefined ? Number(msg.exitCode) : undefined,
							error: typeof msg.error === 'string' ? msg.error : undefined,
						});
					}
				}
			};

			socket.onerror = () => {
				setLastError('Server daemon unreachable');
			};

			socket.onclose = () => {
				wsRef.current = null;
				setStatus('offline');
				if (enabled && attemptRef.current < 3) {
					const delay = Math.min(15_000, 3000 * Math.pow(2, attemptRef.current));
					attemptRef.current += 1;
					reconnectTimerRef.current = setTimeout(() => {
						void connect();
					}, delay);
				}
			};
		} catch (err: any) {
			setStatus('offline');
			setLastError(err?.message || 'Failed to connect to daemon');
		}
	}, [cleanupSocket, enabled, getEnvUrl, isReady, nodeId]);

	useEffect(() => {
		attemptRef.current = 0;
		void connect();
		return () => cleanupSocket();
	}, [connect, cleanupSocket]);

	const callRpc = useCallback(<T = any>(method: string, params: Record<string, any> = {}, timeoutMs = 15_000): Promise<T> => {
		return new Promise((resolve, reject) => {
			const ws = wsRef.current;
			if (!ws || ws.readyState !== WebSocket.OPEN) {
				reject(new Error('Server daemon is offline'));
				return;
			}
			const id = `rpc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
			const timer = setTimeout(() => {
				pendingRef.current.delete(id);
				reject(new Error(`RPC "${method}" timed out`));
			}, timeoutMs);
			pendingRef.current.set(id, { resolve, reject, timer });
			ws.send(JSON.stringify({ id, type: 'rpc', method, params }));
		});
	}, []);

	const sendFrame = useCallback((payload: Record<string, any>) => {
		const ws = wsRef.current;
		if (ws && ws.readyState === WebSocket.OPEN) {
			ws.send(JSON.stringify(payload));
			return true;
		}
		return false;
	}, []);

	const onStream = useCallback((listener: (pkt: StreamPacket) => void) => {
		streamListenersRef.current.add(listener);
		return () => {
			streamListenersRef.current.delete(listener);
		};
	}, []);

	const reconnect = useCallback(() => {
		attemptRef.current = 0;
		void connect();
	}, [connect]);

	return {
		status,
		metrics,
		projectsRoot,
		lastError,
		callRpc,
		sendFrame,
		onStream,
		reconnect,
	};
}
