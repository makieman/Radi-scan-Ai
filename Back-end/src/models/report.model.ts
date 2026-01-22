import mongoose, { Schema, Document } from 'mongoose';

export interface IReport extends Document {
    scanId: mongoose.Types.ObjectId;
    findings: string;
    tbProbability: number;
    createdAt: Date;
    updatedAt: Date;
}

const ReportSchema: Schema = new Schema({
    scanId: {
        type: Schema.Types.ObjectId,
        ref: 'Scan',
        required: true
    },
    findings: { type: String, required: true },
    tbProbability: { type: Number, required: true, min: 0, max: 1 },
}, {
    timestamps: true
});

export const Report = mongoose.model<IReport>('Report', ReportSchema);
