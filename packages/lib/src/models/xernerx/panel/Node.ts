/** @format */

import { Schema } from 'mongoose';

const schema = new Schema(
	{
		id: { type: String, unique: true, required: true },
		slug: { type: String, unique: true, required: true },
		name: { type: String, required: true },
		daemonUrl: { type: String, required: true }, // e.g. https://wings-three.xernerx.com or http://203.0.113.10:8090
		publicIp: { type: String, default: '' },
		region: { type: String, default: '' },
		sshUser: { type: String, default: 'root' },
		sshPort: { type: Number, default: 22 },
		secretEncrypted: { type: String, required: true }, // AES-256-GCM encrypted NODE_SECRET
		lastCapabilities: { type: Schema.Types.Mixed, default: null },
		lastSeenAt: { type: Date, default: null },
	},
	{ timestamps: true }
);

export default schema;
