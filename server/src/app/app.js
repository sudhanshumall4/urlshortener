import express from 'express'
import urlRoutes from '../routes/url.routes.js'
import { redirectUrlController } from '../controllers/url.controller.js';
import cors from 'cors';
const app=express();
app.use(express.json());
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use('/api/health',urlRoutes);
app.get('/:shortCode', redirectUrlController);
export default app;