/** @format */

export type TokenStatus = 'active' | 'inactive' | 'suspended' | 'pending';

export interface TokenListInfo {
	_id: string;
	id?: string;
	name: string;
	status: TokenStatus;
	botId?: string | null;
	botInfo?: {
		id: string;
		name: string;
		vanitySlug?: string;
		avatarUrl?: string | null;
	} | null;
	requestCount?: number;
	lastUsedAt?: string | null;
	expiresAt?: string | null;
	allowedIps?: string[];
	permissions?: {
		secure?: boolean;
		websocket?: boolean;
		translate?: boolean;
		admin?: boolean;
	};
}

export interface FullToken extends TokenListInfo {
	id: string;
	owners: string[];
	botId?: string;
	createdAt: string;
	requestCount?: number;
	lastUsedAt?: string | null;
	expiresAt?: string | null;
	allowedIps?: string[];
}

export interface Token {
	_id: string;
	id: string;
	name: string;
	owners?: string[];
	status: TokenStatus;
	permissions?: {
		secure?: boolean;
		websocket?: boolean;
		translate?: boolean;
	};
	botId?: string;
	requestCount?: number;
	lastUsedAt?: string | null;
	expiresAt?: string | null;
	allowedIps?: string[];
	createdAt?: string;
	updatedAt?: string;
}

export interface UserOption {
	id: string;
	name?: string;
	global_name?: string;
	username?: string;
	avatar?: string;
}
