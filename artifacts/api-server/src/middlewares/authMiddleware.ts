import { Request, Response, NextFunction } from "express";
import { adminAuth } from "../lib/firebase";

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.split("Bearer ")[1];
    try {
      const decodedToken = await adminAuth.verifyIdToken(token);
      // Set auth object for modern routes
      // @ts-ignore
      req.auth = { userId: decodedToken.uid, email: decodedToken.email };
      
      // Provide backwards compatibility for existing routes checking x-firebase-uid
      req.headers["x-firebase-uid"] = decodedToken.uid;
    } catch (error) {
      req.log.warn({ error }, "Invalid or expired Firebase token");
    }
  }
  
  next();
};

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  if (!req.auth?.userId) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  next();
};
