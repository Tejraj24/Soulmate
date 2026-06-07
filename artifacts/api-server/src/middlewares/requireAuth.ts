import { Request, Response, NextFunction } from "express";
import { adminAuth } from "../lib/firebase";

export const requireAuth = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized: Missing or invalid token" });
    return;
  }

  const token = authHeader.split("Bearer ")[1];

  try {
    const decodedToken = await adminAuth.verifyIdToken(token);
    
    // Attach user to req
    req.auth = { userId: decodedToken.uid };
    
    next();
  } catch (error) {
    req.log.error({ error }, "Error verifying Firebase token");
    res.status(401).json({ error: "Unauthorized: Invalid token" });
  }
};
