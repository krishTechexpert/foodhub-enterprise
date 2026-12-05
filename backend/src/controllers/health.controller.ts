import { Request, Response } from "express";
import {getHealthStatus} from "../services/health.service.js"

export const getHealth = async (
  req: Request,
  res: Response,
) => {

    const data =  await getHealthStatus()
    console.log(data)
    return res.status(200).json(data)
  
};