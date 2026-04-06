import express from 'express';
import routerUser from '../routes/api.js';
import cors from 'cors';
import path from 'path';
import { errorMiddleware } from '../middlewares/errorMiddleware.js';
import { fileURLToPath  } from 'url';

export const web = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

web.use(express.json());
web.use(express.urlencoded({ extended: true }));
web.use(cors({
    origin: '*',
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization', 'X-API-KEY']
}));
web.use('/api', routerUser);
web.use(errorMiddleware);
const publicPath = path.join(__dirname,  '..','public');
web.use('/static', express.static(publicPath));