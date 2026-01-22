import { ScanService } from "../services/scan.service";

const scanService = new ScanService();

/**
 * Background job to simulate AI scan processing.
 * This runs asynchronously after the scan metadata is saved.
 */
export const processScanJob = async (scanId: string): Promise<void> => {
    try {
        console.log(`[Job] Started processing scan: ${scanId}`);

        // 1. Mark as Processing
        await scanService.markScanProcessing(scanId);

        // 2. Simulate AI delay (e.g., 5 seconds)
        // In a real app, this would be where AI inference happens.
        await new Promise(resolve => setTimeout(resolve, 5000));

        // 3. Mark as Completed
        await scanService.markScanCompleted(scanId);

        console.log(`[Job] Finished processing scan: ${scanId}`);
    } catch (error: any) {
        console.error(`[Job] Error processing scan ${scanId}:`, error.message);
        await scanService.markScanFailed(scanId, error.message || 'Unknown background processing error');
    }
};
