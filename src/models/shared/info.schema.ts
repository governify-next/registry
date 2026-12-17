import { Schema } from 'mongoose';

export const infoSchema = new Schema(
    {
        title: { type: String, required: true },
        description: { type: String },
        example: { type: String },
    },
    { _id: false },
);
