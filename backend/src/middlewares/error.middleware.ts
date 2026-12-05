import { Request,Response,NextFunction } from "express";
import AppError from "../utills/app-error.js";
export const errorHandler = (error:Error,req:Request,res:Response,next:NextFunction) => {
    console.log("Inside Error Middleware");

    if (error instanceof AppError) {

        return res.status(
          error.statusCode
        ).json({
          success: false,
          message: error.message,
        });
    
      }
    return res.status(500).json({
        success:false,
        message:"Internal Server Error"
    })
}