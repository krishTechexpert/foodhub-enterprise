import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT;

if (!PORT) {
  throw new Error(
    "PORT environment variable is missing"
  );
}

export const env = {
  PORT,
  NODE_ENV:
    process.env.NODE_ENV || "development",
};