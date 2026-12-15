/** @format */

import { Schema } from 'mongoose';

const schema = new Schema(
	{
		id: { type: String, unique: true, required: true },
		userId: { type: String, required: true, index: true },
		label: { type: String, required: true },
		publicKey: { type: String, required: true },
		fingerprint: { type: String, required: true },
	},
	{ timestamps: true }
);

export default schema;
