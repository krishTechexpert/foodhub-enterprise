import express from "express";

const app = express();

const PORT = 5000;

app.use((req,res,next) => {
    console.log('Middleware Executed');
    next();
})

app.use(express.json());

app.get("/health", (req, res) => {
    return res.status(200).json({
      status: "UP",
      service: "foodhub-backend",
      timestamp: new Date().toISOString(),
    });
});

app.post("/test", (req, res) => {
    console.log("Body:", req.body);
    console.log("Method:", req.method);
    console.log("URL:", req.url);
  
    res.json({
      received: req.body,
    });
  });

  app.get("/foods", (req, res) => {
    console.log("Query Params:", req.query);
  
    return res.json({
      query: req.query,
    });
  });

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});