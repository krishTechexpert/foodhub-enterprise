import { Request, Response } from "express";
import {getHealthStatus} from "../services/health.service.js"
export const getHealth = (
  req: Request,
  res: Response
) => {
   const health =  getHealthStatus()
   return res.status(200).json(health)
};