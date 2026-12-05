import express from "express";
import healthRoutes from "./routes/health.route.js";
import {errorHandler} from "./middlewares/error.middleware.js"
const app = express();

app.use(express.json());

app.use("/health", healthRoutes);

app.use(errorHandler)

export default app;