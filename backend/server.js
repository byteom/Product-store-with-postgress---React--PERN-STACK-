import express from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import productRoutes from "./routes/productRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
app.use(helmet()); // helmet is a security middleware that helps you protect your app by setting various HTTP headers
app.use(morgan("dev")); // morgan is a HTTP request logger middleware for node.js
app.use(express.json()); // express.json() is a built-in middleware function in Express. It parses incoming requests with JSON payloads and is based on body-parser

app.use(cors()); // Enable CORS for all routes

//routers

app.use("/api/products", productRoutes);



app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
