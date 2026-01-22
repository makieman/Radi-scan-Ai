import { Router } from "express";
import { uploadScan, getScanDetails, getScanStatus, getScans, serveScanFile } from "../controllers/scan.controller";
import { upload } from "../config/multer.config";

const router = Router();

/**
 * POST /api/scans/upload
 * Role: Radiologist
 */
router.post("/upload", upload.single('file'), uploadScan);

/**
 * GET /api/scans
 */
router.get("/", getScans);

/**
 * GET /api/scans/:id
 */
router.get("/:id", getScanDetails);

/**
 * GET /api/scans/:id/status
 */
router.get("/:id/status", getScanStatus);

/**
 * GET /api/scans/:id/file
 */
router.get("/:id/file", serveScanFile);

export default router;
