/** @format */

export interface PanelNode {
	id: string;
	slug: string;
	name: string;
	daemonUrl: string;
	publicIp: string;
	region: string;
	sshUser: string;
	sshPort: number;
	online: boolean;
	latencyMs: number | null;
	version: string | null;
	appCount: number;
	lastCapabilities?: Record<string, any> | null;
	lastSeenAt?: string | null;
	createdAt?: string;
}

export type AppSourceKind = 'image' | 'git-dockerfile' | 'git-railpack' | 'compose';

export interface AppPort {
	hostPort: number;
	containerPort: number;
	protocol: 'tcp' | 'udp';
}

export interface AppMount {
	type: 'volume' | 'bind';
	name?: string;
	hostPath?: string;
	mountPath: string;
	readOnly?: boolean;
}

export interface AppDomain {
	id?: string;
	hostname: string;
	targetPort: number;
	pathPrefix?: string;
	tlsMode?: 'http01' | 'none';
}

export interface PanelApp {
	id: string;
	nodeId: string;
	nodeName?: string;
	nodeSlug?: string;
	slug: string;
	name: string;
	description: string;
	sourceKind: AppSourceKind;
	sourceConfig: {
		kind?: AppSourceKind;
		image?: string;
		repoUrl?: string;
		branch?: string;
		dockerfilePath?: string;
		composeYaml?: string;
		gitToken?: string;
	};
	envText?: string;
	ports: AppPort[];
	mounts?: AppMount[];
	domains: AppDomain[];
	command: string;
	restartPolicy: string;
	status: 'running' | 'stopped' | 'deploying' | 'error' | string;
	lastDeployedAt: string | null;
	createdAt?: string;
	updatedAt?: string;
}

export interface PanelSshKey {
	id: string;
	userId: string;
	label: string;
	publicKey: string;
	fingerprint: string;
	createdAt?: string;
}

export interface DaemonMetrics {
	cpuPercent: number;
	memUsedBytes: number;
	memTotalBytes: number;
	diskUsedBytes: number;
	diskTotalBytes: number;
	uptimeSeconds?: number;
	containersRunning?: number;
}

export interface DaemonFileEntry {
	name: string;
	path: string;
	type: 'file' | 'directory';
	size?: number;
	mtimeMs?: number;
}

export interface PanelGithubAccount {
	login: string;
	name: string | null;
	avatarUrl: string | null;
}

export interface PanelGithubRepo {
	id: number;
	name: string;
	fullName: string;
	owner: string;
	private: boolean;
	defaultBranch: string;
	cloneUrl: string;
	htmlUrl: string;
	description: string;
	language: string | null;
	updatedAt: string | null;
}

export interface PanelGithubState {
	configured: boolean;
	source: 'panel' | 'env' | null;
	account: PanelGithubAccount | null;
	repos: PanelGithubRepo[];
	tokenError?: string;
}
