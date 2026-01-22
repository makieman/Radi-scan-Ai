import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Define base upload directory
const UPLOAD_BASE = 'uploads';

// Ensure necessary directories exist
const dirs = [
    UPLOAD_BASE,
    path.join(UPLOAD_BASE, 'dicom', 'scans'),
    path.join(UPLOAD_BASE, 'images', 'scans'),
];

dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

// Storage configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        let dest = path.join(UPLOAD_BASE, 'images', 'scans');

        if (ext === '.dcm') {
            dest = path.join(UPLOAD_BASE, 'dicom', 'scans');
        }

        cb(null, dest);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, `${uniqueSuffix}${ext}`);
    }
});

// File filter logic
const fileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    const allowedExtensions = ['.dcm', '.jpg', '.jpeg', '.png'];
    const ext = path.extname(file.originalname).toLowerCase();

    if (allowedExtensions.includes(ext)) {
        cb(null, true);
    } else {
        cb(new Error(`Unsupported file format: ${ext}. Only .dcm, .jpg, .jpeg, and .png are allowed.`));
    }
};

export const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 50 * 1024 * 1024, // 50MB limit
    }
});
