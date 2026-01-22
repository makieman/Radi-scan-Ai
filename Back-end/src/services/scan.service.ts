import { Scan, IScan } from "../models/scan.model";
import { getScanFilePath } from "../utils/file.utils";

export interface ScanData {
    patientId: string;
    filePath: string;
    fileType: 'dicom' | 'image';
    uploadedBy?: string;
}

export class ScanService {
    async getSecurePath(scanId: string): Promise<string> {
        return await getScanFilePath(scanId);
    }

    async processScan(data: ScanData): Promise<IScan> {
        const newScan = new Scan({
            patientId: data.patientId,
            filePath: data.filePath,
            fileType: data.fileType,
            status: 'uploaded',
            uploadedBy: data.uploadedBy || 'system-user',
        });

        await newScan.save();
        console.log('Scan persisted to DB:', newScan._id);

        return newScan;
    }

    async getScanById(scanId: string): Promise<IScan | null> {
        return await Scan.findById(scanId);
    }

    async getAllScans(): Promise<IScan[]> {
        return await Scan.find().sort({ createdAt: -1 });
    }

    async markScanQueued(scanId: string): Promise<IScan | null> {
        return await Scan.findByIdAndUpdate(
            scanId,
            { status: 'queued' },
            { new: true }
        );
    }

    async markScanProcessing(scanId: string): Promise<IScan | null> {
        return await Scan.findByIdAndUpdate(
            scanId,
            { status: 'processing' },
            { new: true }
        );
    }

    async markScanCompleted(scanId: string): Promise<IScan | null> {
        return await Scan.findByIdAndUpdate(
            scanId,
            {
                status: 'completed',
                processedAt: new Date()
            },
            { new: true }
        );
    }

    async markScanFailed(scanId: string, error: string): Promise<IScan | null> {
        return await Scan.findByIdAndUpdate(
            scanId,
            {
                status: 'failed',
                errorMessage: error,
                processedAt: new Date()
            },
            { new: true }
        );
    }
}
