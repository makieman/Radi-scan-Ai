import path from 'path';
import { Scan } from '../models/scan.model';

/**
 * Resolves the absolute file system path for a given scan ID.
 * This ensures that file access is handled internally through verified database records.
 */
export const getScanFilePath = async (scanId: string): Promise<string> => {
    const scan = await Scan.findById(scanId);

    if (!scan) {
        throw new Error(`Scan not found: ${scanId}`);
    }

    // Return the absolute path on the system
    // The filePath in DB is relative to the project root (e.g., uploads/dicom/scans/...)
    return path.resolve(process.cwd(), scan.filePath);
};
