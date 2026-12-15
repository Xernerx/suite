/** @format */

import { Schema } from 'mongoose';

const schema = new Schema(
	{
		id: { type: String, unique: true, required: true },
		nodeId: { type: String, required: true, index: true },
		slug: { type: String, required: true },
		name: { type: String, required: true },
		description: { type: String, default: '' },
		sourceKind: {
			type: String,
			enum: ['image', 'git-railpack', 'git-dockerfile', 'compose'],
			default: 'git-railpack',
		},
		sourceConfigEncrypted: { type: String, default: '' },
		envEncrypted: { type: String, default: '' },
		ports: { type: [Schema.Types.Mixed], default: [] },
		mounts: { type: [Schema.Types.Mixed], default: [] },
		domains: { type: [Schema.Types.Mixed], default: [] },
		command: { type: String, default: '' },
		restartPolicy: { type: String, default: 'unless-stopped' },
		status: { type: String, default: 'stopped' },
		lastDeployedAt: { type: Date, default: null },
	},
	{ timestamps: true }
);

schema.index({ nodeId: 1, slug: 1 }, { unique: true });

export default schema;
