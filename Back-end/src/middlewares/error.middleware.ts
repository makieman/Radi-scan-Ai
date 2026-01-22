import { Request, Response, NextFunction } from 'express';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    // Log the error for debugging
    console.error(`[Error] ${err.name}: ${err.message}`);
    if (err.stack) {
        console.error('Stack trace:', err.stack);
    }

    const statusCode = err.status || err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        error: {
            message: err.message || 'Internal Server Error',
            stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
        }
    });
};
