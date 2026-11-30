import express from 'express'
import urlRoutes from '../routes/url.routes.js'
const app=express();
app.use(express.json());


app.use('/api/health',urlRoutes);
export default app;