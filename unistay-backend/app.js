import express from 'express';
import cors from 'cors';
import propertyRoutes from './routes/propertyRoutes.js';
import userRoutes from './routes/userRoutes.js';
import savedPropertyRoutes from './routes/savedPropertyRoutes.js';
import errorHandler from './middlewares/errorHandler.js';

const app = express();

// Enable CORS for UniStay React frontend
app.use(
    cors({
        origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
        credentials: true
    })
);

// Body parser
app.use(express.json());

// Root health-check endpoint
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'UniStay Backend API is running',
        status: 'success',
        timestamp: new Date().toISOString()
    });
});

// Mount API routes
app.use('/api/properties', propertyRoutes);
app.use('/api/users', userRoutes);
app.use('/api/saved', savedPropertyRoutes);

// Centralized Error Handling Middleware
app.use(errorHandler);

export default app;
