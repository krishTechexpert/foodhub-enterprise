import {
  Request,
  Response,
} from "express";

import {
  createSession,
} from "../services/session.service.js";

export const login =
(
  req: Request,
  res: Response
) => {

  const {
    email,
  } = req.body;

  const sessionId =
    createSession(
      1,
      email
    );

  return res.status(200).json({
    success: true,
    sessionId,
  });

};