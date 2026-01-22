import { Router } from "express";
import scanRoutes from "./scan.routes";

const router = Router();

// Health check endpoint
router.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        service: 'backend',
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

router.use("/scans", scanRoutes);

export default router;
