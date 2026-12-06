import { Request, Response } from "express";

export const profile =
(
  req: Request,
  res: Response
) => {

  return res.json({
    success: true,
    user:
      (req as any).user,
  });

};