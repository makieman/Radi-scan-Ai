import mongoose, { Schema, Document } from 'mongoose';

export interface IScan extends Document {
    patientId: string;
    filePath: string;
    fileType: 'dicom' | 'image';
    status: 'uploaded' | 'queued' | 'processing' | 'completed' | 'failed';
    uploadedBy: string;
    aiResult?: {
        diagnosis?: string;
        confidence?: number;
        findings?: string[];
    };
    processedAt?: Date;
    errorMessage?: string;
    createdAt: Date;
    updatedAt: Date;
}

const ScanSchema: Schema = new Schema({
    patientId: { type: String, required: true },
    filePath: { type: String, required: true },
    fileType: {
        type: String,
        enum: ['dicom', 'image'],
        required: true
    },
    status: {
        type: String,
        enum: ['uploaded', 'queued', 'processing', 'completed', 'failed'],
        default: 'uploaded'
    },
    uploadedBy: { type: String, required: true },
    aiResult: {
        diagnosis: { type: String },
        confidence: { type: Number },
        findings: [{ type: String }]
    },
    processedAt: { type: Date },
    errorMessage: { type: String },
}, {
    timestamps: true
});

export const Scan = mongoose.model<IScan>('Scan', ScanSchema);
