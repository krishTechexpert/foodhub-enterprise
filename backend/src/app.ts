import express from "express";
import healthRoutes from "./routes/health.route.js";

const app = express();

app.use(express.json());

app.use("/health", healthRoutes);

export default app;