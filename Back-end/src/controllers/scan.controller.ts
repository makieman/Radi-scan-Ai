import { Request, Response, NextFunction } from "express";
import { ScanService } from "../services/scan.service";
import { processScanJob } from "../jobs/scanProcessor.job";
import path from "path";

const scanService = new ScanService();

/**
 * Upload a new X-ray scan (Image or DICOM)
 * Role: Radiologist
 */
export const uploadScan = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const file = req.file;
        const { patientId } = req.body;

        if (!patientId) {
            return res.status(400).json({
                success: false,
                message: "Missing patient ID",
            });
        }

        if (!file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded or invalid file format",
            });
        }

        // Detect file type
        const ext = path.extname(file.originalname).toLowerCase();
        const fileType = ext === '.dcm' ? 'dicom' : 'image';

        // Call Service Layer
        const result = await scanService.processScan({
            patientId,
            filePath: file.path,
            fileType,
            uploadedBy: (req as any).user?.id || 'system-user'
        });

        // Trigger background processing asynchronously (NON-BLOCKING)
        processScanJob(result._id.toString()).catch(err => {
            console.error('Failed to trigger background job:', err);
        });

        res.status(201).json({
            success: true,
            scanId: result._id,
            fileType: result.fileType,
            status: result.status,
            message: "Scan uploaded and persisted successfully",
            data: {
                id: result._id,
                patientId: result.patientId,
                status: result.status,
                filePath: result.filePath,
                createdAt: result.createdAt
            },
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get full details of a scan
 * Role: Radiologist/Doctor
 */
export const getScanDetails = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const id = req.params.id as string;
        const scan = await scanService.getScanById(id);

        if (!scan) {
            return res.status(404).json({
                success: false,
                message: "Scan not found",
            });
        }

        res.status(200).json({
            success: true,
            data: {
                id: scan._id,
                patientId: scan.patientId,
                status: scan.status,
                fileType: scan.fileType,
                aiResult: scan.aiResult,
                createdAt: scan.createdAt,
                updatedAt: scan.updatedAt,
                processedAt: scan.processedAt,
                errorMessage: scan.errorMessage
            },
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get basic status of a scan
 */
export const getScanStatus = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const id = req.params.id as string;
        const scan = await scanService.getScanById(id);

        if (!scan) {
            return res.status(404).json({
                success: false,
                message: "Scan not found",
            });
        }

        res.status(200).json({
            success: true,
            data: {
                id: scan._id,
                status: scan.status,
                createdAt: scan.createdAt,
                updatedAt: scan.updatedAt,
                processedAt: scan.processedAt
            },
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get all scans (Dashboard list)
 */
export const getScans = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const scans = await scanService.getAllScans();
        res.status(200).json({
            success: true,
            data: scans.map(scan => ({
                id: scan._id,
                patientId: scan.patientId,
                status: scan.status,
                fileType: scan.fileType,
                uploadedBy: scan.uploadedBy,
                createdAt: scan.createdAt,
                processedAt: scan.processedAt,
                aiResult: scan.aiResult
            }))
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Securely serve a scan file (Image or DICOM)
 */
export const serveScanFile = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const id = req.params.id as string;
        const filePath = await scanService.getSecurePath(id);

        if (!filePath) {
            return res.status(404).json({
                success: false,
                message: "File not found or unauthorized",
            });
        }

        const absolutePath = path.resolve(filePath);
        res.sendFile(absolutePath);
    } catch (error) {
        next(error);
    }
};
