import { Request, Response } from "express";
import {getHealthStatus} from "../services/health.service.js"
import AppError from "../utills/app-error.js";
export const getHealth = (
  req: Request,
  res: Response
) => {
  // const health =  getHealthStatus()
  // return res.status(200).json(health)
  throw new AppError(
    404,
    "Health endpoint not available"
  );
};