/** @format */

import { BrowserWindow, Menu, Tray, app, globalShortcut, nativeImage } from 'electron';
import Store from 'electron-store';
import { fileURLToPath } from 'url';
import fs from 'fs';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export type WindowControlsStyle = 'system' | 'windows' | 'macos' | 'xernerx';
export type DesktopAppIcon = 'default' | 'blue' | 'cyan' | 'green' | 'gold' | 'orange' | 'red' | 'pink' | 'white' | 'black';
export type StartupLocation =
	'last' | 'explore' | 'dashboard' | 'account' | 'store' | 'portal' | 'api' | 'docs' | 'cdn' | 'haste' | 'blog' | 'translate' | 'website' | 'help' | 'admin' | 'hosting' | 'panel';

export const VALID_APP_ICONS: DesktopAppIcon[] = ['default', 'blue', 'cyan', 'green', 'gold', 'orange', 'red', 'pink', 'white', 'black'];

export function normalizeAppIcon(raw?: string | null): DesktopAppIcon {
	if (!raw || typeof raw !== 'string') return 'default';
	const cleaned = raw.trim().toLowerCase() as DesktopAppIcon;
	return VALID_APP_ICONS.includes(cleaned) ? cleaned : 'default';
}

export function resolveAppIconPath(publicDir: string, appIcon?: string | null, ext: 'ico' | 'png' = 'ico'): string {
	const variant = normalizeAppIcon(appIcon);
	const filename = variant === 'default' ? `icon.${ext}` : `icon-${variant}.${ext}`;
	const candidate = path.join(publicDir, filename);
	if (fs.existsSync(candidate)) {
		return candidate;
	}
	return path.join(publicDir, `icon.${ext}`);
}

export const STARTUP_LOCATION_URLS: Record<Exclude<StartupLocation, 'last'>, string> = {
	explore: 'https://app.xernerx.com',
	dashboard: 'https://app.xernerx.com/dashboard',
	account: 'https://account.xernerx.com',
	store: 'https://store.xernerx.com',
	portal: 'https://portal.xernerx.com',
	api: 'https://api.xernerx.com',
	docs: 'https://docs.xernerx.com',
	cdn: 'https://cdn.xernerx.com',
	haste: 'https://haste.xernerx.com',
	blog: 'https://blog.xernerx.com',
	translate: 'https://translate.xernerx.com',
	website: 'https://www.xernerx.com',
	help: 'https://info.xernerx.com',
	admin: 'https://admin.xernerx.com',
	hosting: 'https://hosting.xernerx.com',
	panel: 'https://panel.xernerx.com',
};

export function normalizeStartupLocation(raw?: string | null): StartupLocation {
	if (!raw || typeof raw !== 'string') return 'dashboard';
	const cleaned = raw.trim().toLowerCase();
	if (cleaned === 'last') return 'last';
	if (cleaned in STARTUP_LOCATION_URLS) {
		return cleaned as StartupLocation;
	}
	for (const [key, baseUrl] of Object.entries(STARTUP_LOCATION_URLS)) {
		if (cleaned === baseUrl.toLowerCase()) {
			return key as StartupLocation;
		}
	}
	return 'dashboard';
}

const SUBDOMAIN_TO_PORT: Record<string, string> = {
	www: '4000',
	api: '4001',
	cdn: '4002',
	account: '4003',
	app: '4004',
	docs: '4005',
	admin: '4006',
	info: '4007',
	store: '4008',
	portal: '4009',
	hosting: '4010',
	haste: '4011',
	blog: '4012',
	panel: '4014',
	translate: '4015',
};

const PORT_TO_SUBDOMAIN: Record<string, string> = {
	'4000': 'www',
	'4001': 'api',
	'4002': 'cdn',
	'4003': 'account',
	'4004': 'app',
	'4005': 'docs',
	'4006': 'admin',
	'4007': 'info',
	'4008': 'store',
	'4009': 'portal',
	'4010': 'hosting',
	'4011': 'haste',
	'4012': 'blog',
	'4014': 'panel',
	'4015': 'translate',
};

export function loadEnvDomain(): string {
	const existing = (process.env.NEXT_PUBLIC_DOMAIN || process.env.DOMAIN || '').trim();
	if (existing) return existing;
	const candidates = [path.resolve(__dirname, '../.env'), path.resolve(__dirname, '../../../.env'), path.resolve(process.cwd(), '.env')];
	for (const envFile of candidates) {
		try {
			if (!fs.existsSync(envFile)) continue;
			const content = fs.readFileSync(envFile, 'utf-8');
			for (const rawLine of content.split(/\r?\n/)) {
				const line = rawLine.trim();
				if (!line || line.startsWith('#')) continue;
				const match = line.match(/^(?:NEXT_PUBLIC_DOMAIN|DOMAIN)\s*=\s*(.+)$/);
				if (match?.[1]) {
					const val = match[1].trim().replace(/^['"]|['"]$/g, '');
					if (val) {
						process.env.DOMAIN = val;
						process.env.NEXT_PUBLIC_DOMAIN = val;
						return val;
					}
				}
			}
		} catch {}
	}
	return '';
}

export function extractSuiteSubdomain(parsed: URL, customDomain?: string): string {
	const host = parsed.hostname.toLowerCase();
	const isHostIp = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/.test(host);
	if (host === 'localhost' || host === '127.0.0.1' || isHostIp) {
		return PORT_TO_SUBDOMAIN[parsed.port] || 'app';
	}
	const cleanDomain = (customDomain || 'xernerx.com').toLowerCase().replace(/^www\./, '');
	let stripped = host;
	for (const suffix of [`.${cleanDomain}`, '.xernerx.com']) {
		if (stripped.endsWith(suffix)) {
			stripped = stripped.slice(0, -suffix.length);
			break;
		}
	}
	if (stripped === cleanDomain || stripped === 'xernerx.com' || stripped === '') {
		return 'www';
	}
	stripped = stripped.replace(/\.(?:dev|canary)$/i, '');
	if (stripped === 'dev' || stripped === 'canary' || stripped === '') {
		return 'www';
	}
	return stripped in SUBDOMAIN_TO_PORT ? stripped : 'app';
}

export function isSuiteUrl(rawUrl: string, customDomain?: string): boolean {
	if (!rawUrl || !/^https?:\/\//i.test(rawUrl)) return false;
	try {
		const parsed = new URL(rawUrl);
		const host = parsed.hostname.toLowerCase();
		const isHostIp = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/.test(host);
		if (host === 'localhost' || host === '127.0.0.1' || isHostIp) {
			return !parsed.port || parsed.port in PORT_TO_SUBDOMAIN;
		}
		const cleanDomain = (customDomain || 'xernerx.com').toLowerCase().replace(/^www\./, '');
		return host === 'xernerx.com' || host.endsWith('.xernerx.com') || host === cleanDomain || host.endsWith(`.${cleanDomain}`);
	} catch {
		return false;
	}
}

export function isPersistableSuiteUrl(rawUrl?: string | null, customDomain?: string): rawUrl is string {
	if (!rawUrl || !isSuiteUrl(rawUrl, customDomain)) return false;
	try {
		const parsed = new URL(rawUrl);
		const p = parsed.pathname.toLowerCase();
		if (p === '/overlay' || p.startsWith('/overlay/')) return false;
		if (p === '/login' || p.startsWith('/login/') || p === '/logout' || p.startsWith('/logout/')) return false;
		if (p.startsWith('/api/auth')) return false;
		if (p.startsWith('/oauth2/')) return false;
		return true;
	} catch {
		return false;
	}
}

export function resolveDesktopTargetUrl(baseUrl: string, opts: { isPackaged: boolean; isCanary: boolean; domain: string }): string {
	const { isPackaged, isCanary, domain } = opts;
	if (!isSuiteUrl(baseUrl, domain)) {
		return baseUrl;
	}
	const isIp = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/.test(domain);
	const isLocal = !isPackaged && (!domain || isIp || domain === 'localhost' || domain === '127.0.0.1');

	try {
		const parsed = new URL(baseUrl);
		const sub = extractSuiteSubdomain(parsed, domain);

		if (isLocal) {
			parsed.protocol = 'http:';
			parsed.port = SUBDOMAIN_TO_PORT[sub] || '4004';
			parsed.hostname = domain || '127.0.0.1';
			return parsed.toString().replace(/\/$/, parsed.pathname === '/' ? '' : '/');
		}

		const targetDomain = (!isPackaged && domain ? domain : 'xernerx.com').replace(/^www\./, '');
		const envSegment = isPackaged ? (isCanary ? '.canary' : '') : '.dev';
		parsed.protocol = 'https:';
		parsed.port = '';
		parsed.hostname = `${sub}${envSegment}.${targetDomain}`;
		return parsed.toString().replace(/\/$/, parsed.pathname === '/' ? '' : '/');
	} catch {
		return baseUrl;
	}
}

export type Metadata = {
	debug?: boolean;
	hardwareAcceleration?: boolean;
	startMinimized?: boolean;
	startMaximized?: boolean;
	startOnBoot?: boolean;
	alwaysOnTop?: boolean;
	minimizeOnClose?: boolean;
	globalHotkey?: boolean;
	globalQuickLauncher?: boolean;
	quickCaptureHotkey?: boolean;
	streamerMode?: boolean;
	batterySaver?: boolean;
	openExternalInBrowser?: boolean;
	discordRpc?: boolean;
	desktopNotifications?: boolean;
	dailyStreakReminder?: boolean;
	idlePrivacyShield?: boolean;
	idleAfkRpc?: boolean;
	explorerContextMenu?: boolean;
	cdnWatchFolder?: string;
	windowControls?: WindowControlsStyle;
	appIcon?: DesktopAppIcon;
	startupLocation?: StartupLocation;
};

export const DEFAULT_METADATA: Metadata = {
	debug: false,
	hardwareAcceleration: true,
	startMinimized: false,
	startMaximized: false,
	startOnBoot: false,
	alwaysOnTop: false,
	minimizeOnClose: false,
	globalHotkey: true,
	globalQuickLauncher: false,
	quickCaptureHotkey: false,
	streamerMode: false,
	batterySaver: true,
	openExternalInBrowser: true,
	discordRpc: true,
	desktopNotifications: true,
	dailyStreakReminder: true,
	idlePrivacyShield: false,
	idleAfkRpc: true,
	explorerContextMenu: false,
	cdnWatchFolder: '',
	windowControls: 'system',
	appIcon: 'default',
	startupLocation: 'dashboard',
};

let cachedMetadata: Metadata | null = null;
let lastInternalWriteAt = 0;

export function sanitizeMetadata(raw?: Partial<Metadata> | null): Metadata {
	const merged = { ...DEFAULT_METADATA, ...(raw && typeof raw === 'object' ? raw : {}) };
	const validControls: WindowControlsStyle[] = ['system', 'windows', 'macos', 'xernerx'];
	return {
		...merged,
		debug: Boolean(merged.debug),
		hardwareAcceleration: merged.hardwareAcceleration !== false,
		startMinimized: Boolean(merged.startMinimized),
		startMaximized: Boolean(merged.startMaximized),
		startOnBoot: Boolean(merged.startOnBoot),
		alwaysOnTop: Boolean(merged.alwaysOnTop),
		minimizeOnClose: Boolean(merged.minimizeOnClose),
		globalHotkey: merged.globalHotkey !== false,
		globalQuickLauncher: Boolean(merged.globalQuickLauncher),
		quickCaptureHotkey: Boolean(merged.quickCaptureHotkey),
		streamerMode: Boolean(merged.streamerMode),
		batterySaver: merged.batterySaver !== false,
		openExternalInBrowser: merged.openExternalInBrowser !== false,
		discordRpc: merged.discordRpc !== false,
		desktopNotifications: merged.desktopNotifications !== false,
		dailyStreakReminder: merged.dailyStreakReminder !== false,
		idlePrivacyShield: Boolean(merged.idlePrivacyShield),
		idleAfkRpc: merged.idleAfkRpc !== false,
		explorerContextMenu: Boolean(merged.explorerContextMenu),
		cdnWatchFolder: typeof merged.cdnWatchFolder === 'string' ? merged.cdnWatchFolder.trim() : '',
		windowControls: validControls.includes(merged.windowControls as WindowControlsStyle) ? (merged.windowControls as WindowControlsStyle) : 'system',
		appIcon: normalizeAppIcon(merged.appIcon),
		startupLocation: normalizeStartupLocation(merged.startupLocation),
	};
}

export function getMetadataFilePath(): string {
	if (app.isPackaged) {
		return path.join(process.resourcesPath, 'metadata.json');
	}
	const projectMeta = path.resolve(__dirname, '../metadata.json');
	if (fs.existsSync(projectMeta) || fs.existsSync(path.resolve(__dirname, '../package.json'))) {
		return projectMeta;
	}
	return path.join(process.cwd(), 'metadata.json');
}

export function getUserMetadataFilePath(): string {
	return path.join(app.getPath('userData'), 'metadata.json');
}

function writeAndFlushFile(filePath: string, content: string): void {
	const dir = path.dirname(filePath);
	if (!fs.existsSync(dir)) {
		fs.mkdirSync(dir, { recursive: true });
	}
	const fd = fs.openSync(filePath, 'w');
	try {
		fs.writeFileSync(fd, content, 'utf-8');
		fs.fsyncSync(fd);
	} finally {
		fs.closeSync(fd);
	}
}

export function loadMetadata(store: Store, log: (msg: string) => void, forceReload = false): Metadata {
	if (cachedMetadata && !forceReload) {
		return { ...cachedMetadata };
	}

	const primaryFile = getMetadataFilePath();
	const userFile = getUserMetadataFilePath();
	const overrides = (store.get('metadataOverrides') as Partial<Metadata> | undefined) || {};

	let primaryData: Partial<Metadata> = {};
	try {
		if (fs.existsSync(primaryFile)) {
			primaryData = JSON.parse(fs.readFileSync(primaryFile, 'utf-8'));
		}
	} catch {
		log(`WARNING: Failed to load ${primaryFile}`);
	}

	let userData: Partial<Metadata> = {};
	let hasUserFile = false;
	try {
		if (fs.existsSync(userFile)) {
			log(`LOADING: ${userFile}`);
			userData = JSON.parse(fs.readFileSync(userFile, 'utf-8'));
			hasUserFile = true;
		} else {
			log(`LOADING: ${primaryFile}`);
		}
	} catch {
		log(`WARNING: Failed to load ${userFile}`);
	}

	// Never let shipped resources/metadata.json (primaryData) overwrite user settings stored in
	// electron-store (overrides) or %APPDATA%/Xernerx App/metadata.json (userData) across app updates.
	const resolved = sanitizeMetadata({
		...DEFAULT_METADATA,
		...primaryData,
		...overrides,
		...userData,
	});

	cachedMetadata = resolved;

	try {
		store.set('metadataOverrides', resolved);
		if (!hasUserFile && Object.keys(overrides).length > 0) {
			writeAndFlushFile(userFile, JSON.stringify(resolved, null, '\t') + '\n');
		}
	} catch {}

	return { ...resolved };
}

export function persistMetadata(store: Store, patch: Partial<Metadata>, log: (msg: string) => void): Metadata {
	const current = loadMetadata(store, log, false);
	const updated = sanitizeMetadata({ ...current, ...patch });
	const serialized = JSON.stringify(updated, null, '\t') + '\n';

	cachedMetadata = updated;
	lastInternalWriteAt = Date.now();

	const userFile = getUserMetadataFilePath();

	try {
		store.set('metadataOverrides', updated);
	} catch {}

	try {
		writeAndFlushFile(userFile, serialized);
		log(`SAVED: ${userFile}`);
	} catch {
		log(`WARNING: Could not write to ${userFile}`);
	}

	return { ...updated };
}

export function broadcastMetadataUpdate(updated: Metadata) {
	for (const bw of BrowserWindow.getAllWindows()) {
		if (!bw.isDestroyed()) {
			bw.webContents.send('metadata:updated', updated);
		}
	}
}

export function watchMetadataFile(onUpdate: () => void) {
	const watchedFiles = Array.from(new Set([getUserMetadataFilePath(), getMetadataFilePath()]));
	for (const metaFile of watchedFiles) {
		try {
			fs.watchFile(metaFile, { interval: 1000 }, (curr, prev) => {
				if (curr.mtimeMs === prev.mtimeMs) return;
				if (Date.now() - lastInternalWriteAt < 1500) return;
				onUpdate();
			});
		} catch {}
	}
}

export function syncGlobalHotkey(enabled: boolean | undefined, getWin: () => BrowserWindow | undefined) {
	try {
		globalShortcut.unregister('CommandOrControl+Shift+X');
		if (enabled !== false) {
			globalShortcut.register('CommandOrControl+Shift+X', () => {
				const win = getWin();
				if (!win || win.isDestroyed()) return;
				if (win.isVisible() && win.isFocused()) {
					win.minimize();
				} else {
					if (win.isMinimized()) win.restore();
					win.show();
					win.focus();
				}
			});
		}
	} catch {}
}

let activeTrayMenuUpdater: (() => void) | null = null;

export function updateSystemTrayIcon(tray: Tray | null, publicDir: string, appIcon?: DesktopAppIcon) {
	if (!tray) return;
	try {
		const icoPath = resolveAppIconPath(publicDir, appIcon, 'ico');
		const pngPath = resolveAppIconPath(publicDir, appIcon, 'png');
		const resolvedIconPath = process.platform === 'darwin' && fs.existsSync(pngPath) ? pngPath : fs.existsSync(icoPath) ? icoPath : pngPath;
		if (fs.existsSync(resolvedIconPath)) {
			let trayImg = nativeImage.createFromPath(resolvedIconPath);
			if (process.platform === 'darwin' && !trayImg.isEmpty()) {
				trayImg = trayImg.resize({ width: 18, height: 18 });
			}
			if (!trayImg.isEmpty()) {
				tray.setImage(trayImg);
			}
		}
		activeTrayMenuUpdater?.();
	} catch {}
}

export function createSystemTray(
	iconPath: string,
	webUrl: string,
	getWin: () => BrowserWindow | undefined,
	onToggleOverlay: () => void,
	onQuit: () => void,
	opts?: {
		getMeta?: () => Metadata;
		onToggleNotifications?: (enabled: boolean) => void;
		onToggleStreamerMode?: (enabled: boolean) => void;
		onToggleDiscordRpc?: (enabled: boolean) => void;
		onSelectAppIcon?: (appIcon: DesktopAppIcon) => void;
		onQuickCapture?: (sourceType: 'screen' | 'clipboard') => void;
		onOpenCompanionWindow?: () => void;
		onSetDockedMode?: (side: 'left' | 'right' | null) => void;
		onRestart?: () => void;
	}
): Tray | null {
	try {
		const pngFallback = iconPath.replace(/\.ico$/i, '.png');
		const resolvedIconPath = process.platform === 'darwin' && fs.existsSync(pngFallback) ? pngFallback : fs.existsSync(iconPath) ? iconPath : pngFallback;
		if (!fs.existsSync(resolvedIconPath)) return null;

		let trayIcon = nativeImage.createFromPath(resolvedIconPath);
		if (process.platform === 'darwin' && !trayIcon.isEmpty()) {
			trayIcon = trayIcon.resize({ width: 18, height: 18 });
		}

		const tray = new Tray(trayIcon.isEmpty() ? resolvedIconPath : trayIcon);
		tray.setToolTip('Xernerx App');

		const ICON_MENU_OPTIONS: Array<{ value: DesktopAppIcon; label: string }> = [
			{ value: 'default', label: 'Xerple (Default)' },
			{ value: 'blue', label: 'Electric Blue' },
			{ value: 'cyan', label: 'Arctic Cyan' },
			{ value: 'green', label: 'Lush Green' },
			{ value: 'gold', label: 'Amber Gold' },
			{ value: 'orange', label: 'Sunset Orange' },
			{ value: 'red', label: 'Crimson Red' },
			{ value: 'pink', label: 'Vibrant Pink' },
			{ value: 'white', label: 'Monochrome White' },
			{ value: 'black', label: 'Obsidian Black' },
		];

		const buildMenu = () => {
			const currentMeta = opts?.getMeta?.() || DEFAULT_METADATA;
			const activeIcon = normalizeAppIcon(currentMeta.appIcon);
			return Menu.buildFromTemplate([
				{
					label: 'Open Xernerx',
					click: () => {
						const win = getWin();
						if (!win || win.isDestroyed()) return;
						if (win.isMinimized()) win.restore();
						win.show();
						win.focus();
					},
				},
				{
					label: 'New Companion Window (Ctrl+Shift+N)',
					click: () => opts?.onOpenCompanionWindow?.(),
				},
				{
					label: 'Docked Sidebar Mode',
					submenu: [
						{
							label: 'Snap Left Sidebar',
							click: () => opts?.onSetDockedMode?.('left'),
						},
						{
							label: 'Snap Right Sidebar',
							click: () => opts?.onSetDockedMode?.('right'),
						},
						{
							label: 'Restore Normal Window',
							click: () => opts?.onSetDockedMode?.(null),
						},
					],
				},
				{
					label: 'App Icon (Taskbar & Tray)',
					submenu: ICON_MENU_OPTIONS.map((opt) => ({
						label: opt.label,
						type: 'radio' as const,
						checked: activeIcon === opt.value,
						click: () => {
							opts?.onSelectAppIcon?.(opt.value);
						},
					})),
				},
				{
					label: 'Live Overlay Monitor',
					click: () => onToggleOverlay(),
				},
				{
					label: 'Quick Screen Capture to CDN',
					click: () => opts?.onQuickCapture?.('screen'),
				},
				{
					label: 'Upload Clipboard Image to CDN',
					click: () => opts?.onQuickCapture?.('clipboard'),
				},
				{ type: 'separator' },
				{
					label: 'Dashboard',
					click: () => {
						const win = getWin();
						if (!win || win.isDestroyed()) return;
						win.show();
						win.focus();
						win.loadURL(`${webUrl}/dashboard`).catch(() => {});
					},
				},
				{
					label: 'Developer Portal',
					click: () => {
						const win = getWin();
						if (!win || win.isDestroyed()) return;
						win.show();
						win.focus();
						const portalUrl = resolveDesktopTargetUrl(STARTUP_LOCATION_URLS.portal, {
							isPackaged: app.isPackaged,
							isCanary: app.getVersion().includes('canary'),
							domain: loadEnvDomain(),
						});
						win.loadURL(portalUrl).catch(() => {});
					},
				},
				{ type: 'separator' },
				{
					label: 'Discord Rich Presence (RPC)',
					type: 'checkbox',
					checked: currentMeta.discordRpc !== false,
					click: (menuItem) => {
						opts?.onToggleDiscordRpc?.(menuItem.checked);
						tray.setContextMenu(buildMenu());
					},
				},
				{
					label: 'Desktop Notifications',
					type: 'checkbox',
					checked: currentMeta.desktopNotifications !== false,
					click: (menuItem) => {
						opts?.onToggleNotifications?.(menuItem.checked);
						tray.setContextMenu(buildMenu());
					},
				},
				{
					label: 'Streamer Protection (Anti-Capture)',
					type: 'checkbox',
					checked: Boolean(currentMeta.streamerMode),
					click: (menuItem) => {
						opts?.onToggleStreamerMode?.(menuItem.checked);
						tray.setContextMenu(buildMenu());
					},
				},
				{ type: 'separator' },
				{
					label: 'Restart App',
					click: () => {
						if (opts?.onRestart) {
							opts.onRestart();
						} else {
							app.relaunch();
							app.exit(0);
						}
					},
				},
				{
					label: 'Quit Xernerx',
					click: () => {
						onQuit();
						app.quit();
					},
				},
			]);
		};

		activeTrayMenuUpdater = () => {
			try {
				tray.setContextMenu(buildMenu());
			} catch {}
		};

		tray.setContextMenu(buildMenu());
		tray.on('click', () => {
			const win = getWin();
			if (!win || win.isDestroyed()) return;
			if (win.isMinimized()) win.restore();
			win.show();
			win.focus();
		});
		return tray;
	} catch {
		return null;
	}
}
