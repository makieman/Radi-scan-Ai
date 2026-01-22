import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import routes from './routes';
import { errorHandler } from './middlewares/error.middleware';

// Initialize the Express application
// "app" is the request-processing machine
const app: Express = express();

// ============================================
// 1. GLOBAL MIDDLEWARE (Runs before routes)
// ============================================

// Parse incoming JSON requests (req.body)
// IMPORTANT: Must come BEFORE routes so that body data is available
app.use(express.json());

// Enable Cross-Origin Resource Sharing (CORS)
// Allows the frontend to communicate with this backend
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true,
}));

// Set security headers to protect against common vulnerabilities
app.use(helmet());

// ============================================
// 2. ROUTE MOUNTING
// ============================================

// Root route
app.get('/', (req: Request, res: Response) => {
    res.json({ message: 'API is running' });
});

// API Routes
app.use('/api', routes);

// ============================================
// 3. ERROR HANDLING (Runs after routes)
// ============================================

// Global error handler
// Catches any errors that occur during route processing
app.use(errorHandler);

export default app;
