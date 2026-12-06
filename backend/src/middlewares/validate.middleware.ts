import { Request,Response,NextFunction } from "express";
import { z } from "zod";
import AppError from "../utills/app-error.js";

export const validate = (schema:z.ZodType) => {
    return (req:Request,res:Response,next:NextFunction) => {
        const result = schema.safeParse(req.body);

        if(!result.success){
            const message = result.error.issues.map(issue => issue.message).join(',');
            return next(new AppError(400,message))
        }

        next();
        // next () both same as there is no code after next in success case
        //return next() and next() both same
    }
}