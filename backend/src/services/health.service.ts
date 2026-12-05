import AppError from "../utills/app-error.js";
export const getHealthStatus = async () => {

  throw new AppError(400,
    "Database Down"
  );

};