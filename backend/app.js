import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
dotenv.config({ quiet: true, path: './.env' });
import cookieParser from 'cookie-parser';
import env from './configs/env.js';
import path from 'path';
import { fileURLToPath } from 'url';

import accountRouter from './routes/account.route.js';
import roleRouter from './routes/masters/role.route.js';




const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const allowedOrigins = [env.appUrl, env.adminUrl].filter(Boolean); // Filter out any undefined or empty values
console.log(allowedOrigins);


const app = express();


app.use(express.json({ limit: '5000mb' }));
app.use(express.urlencoded({ extended: true, limit: '5000mb' }));
app.use(cookieParser());
app.use(bodyParser.json({ limit: '5000mb' }));
app.use(bodyParser.urlencoded({ limit: '5000mb', extended: true }));
app.use(cors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    optionsSuccessStatus: 200,
}));

// static routes
app.use("/api/uploads", express.static(path.join(__dirname, "uploads")));

// All routes
app.use("/api/accounts", accountRouter);
app.use("/api/roles", roleRouter);


// UI Static Serving
if (['quality', 'production'].includes(env.nodeEnv)) {    
    // =========================
    // 2. Admin UI
    // =========================
    const adminDistPath = path.join(__dirname, "..", "admin", "dist");
    // Serve Admin static assets
    app.use( "/admin", express.static(adminDistPath));
    // Admin SPA fallback
    app.get(/^\/admin(?:\/.*)?$/, (_, res) => {
        res.sendFile(path.join(adminDistPath, "index.html"));
    });
    
    // ==========================
    // 1. User UI
    // ==========================
    // const frontendDistPath = path.join(__dirname, "..", "frontend", "dist");
    // // Serve User frontend static assets
    // app.use(express.static(frontendDistPath));
    // // User frontend SPA fallback
    // app.get(/^\/(?!api|admin)(.*)$/, (_, res) => {
    //     res.sendFile(path.join(frontendDistPath, "index.html"));
    // });
}

// ping
app.get("/api/ping", (req, res) => {
    res.status(200).json({ message: "Welcome to the Shiv Portfolio API..." });
});

export default app;