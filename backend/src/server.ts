import express from "express";

const app = express();

const PORT = 5000;

app.get("/health", (req, res) => {
    return res.status(200).json({
      status: "UP",
      service: "foodhub-backend",
      timestamp: new Date().toISOString(),
    });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});