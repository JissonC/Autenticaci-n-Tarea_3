import mongoose from "mongoose";
import dotenv from "dotenv";
import { User } from "../models/user.js";

dotenv.config();

const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/eventosdb";

const createUser = async () => {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("✅ Conectado a MongoDB");

    const username = process.env.ADMIN_USER || "admin";
    const password = process.env.ADMIN_PASS || "1234";

    const exists = await User.findOne({ username });
    if (exists) {
      console.log("⚠️ El usuario ya existe:", username);
    } else {
      const user = new User({ username, password });
      await user.save();
      console.log("🎉 Usuario creado correctamente:", username);
    }

    await mongoose.disconnect();
  } catch (err) {
    console.error("❌ Error al crear usuario:", err);
  }
};

createUser();
