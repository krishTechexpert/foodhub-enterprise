import {
    Router,
  } from "express";
  
  import {
    login,
  } from "../controllers/auth.controller.js";
  
  import {
    validate,
  } from "../middlewares/validate.middleware.js";
  
  import { registerSchema } from "../validations/auth.validation.js";
import { requireSession } from "../middlewares/session.middleware.js";
import { profile } from "../controllers/profile.controller.js";
  
  const router = Router();
  

  router.post(
    "/login",
    login
  );

  router.get(
    "/profile",
    requireSession,
    profile
  );
  
  export default router;