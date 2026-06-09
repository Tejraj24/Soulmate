import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);

const allowedOrigins = [
  "https://soullmate.netlify.app",
  "https://soulmate.netlify.app",
  "http://localhost:5173",
  "http://localhost:5000",
];

app.use(
  cors({
    credentials: true,
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

import { authMiddleware } from "./middlewares/authMiddleware";

app.use(authMiddleware);

import { analyticsTracker } from "./middlewares/analyticsTracker";
app.use(analyticsTracker);

import path from "path";
// Serve uploads directory publicly
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

import uploadRouter from "./routes/upload";
app.use("/api", uploadRouter);
app.use("/api", router);

export default app;
