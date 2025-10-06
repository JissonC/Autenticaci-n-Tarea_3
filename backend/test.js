import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import dotenv from "dotenv";
import performance from "./middlewares/performance.js";
import eventosRouter from "./routes/eventos.js";
import authRouter from "./controllers/auth.js";
import authJWT from "./middlewares/authJWT.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3030;
const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/eventosdb";

// Middlewares
app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use(performance);

// Conexión MongoDB
mongoose.connect(MONGO_URL)
  .then(() => console.log("✅ Mongo conectado"))
  .catch(err => console.error("❌ Error Mongo:", err));

// 🔹 Rutas
app.use("/api/auth", authRouter);         
app.use("/api/eventos", authJWT, eventosRouter); 

// Servidor
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`));
