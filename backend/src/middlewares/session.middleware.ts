import {
    Request,
    Response,
    NextFunction,
  } from "express";
  
  import AppError from "../utills/app-error.js";
  
  import {
    getSession,
  } from "../services/session.service.js";
  
  export const requireSession =
  (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
  
    const sessionId =
      req.headers[
        "session-id"
      ] as string;
  
    if (!sessionId) {
  
      return next(
        new AppError(
          401,
          "Session ID required"
        )
      );
  
    }
  
    const session =
      getSession(
        sessionId
      );
  
    if (!session) {
  
      return next(
        new AppError(
          401,
          "Invalid session"
        )
      );
  
    }
  
    (req as any).user =
      session;
  
    next();
  };