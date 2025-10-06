import { Router } from "express";
import mongoose from "mongoose";
import { Event } from "../models/event.js";

const router = Router();

// Crear evento
router.post("/", async (req, res) => {
  try {
    const nuevo = new Event(req.body);
    const saved = await nuevo.save();
    res.status(201).json({ message: "Evento creado", data: saved });
  } catch (err) {
    res.status(400).json({ message: "Error al crear evento", details: err.message });
  }
});

// Listar eventos
router.get("/", async (req, res) => {
  try {
    const eventos = await Event.find();
    res.json({ eventos });
  } catch (err) {
    res.status(500).json({ message: "Error al obtener eventos", details: err.message });
  }
});

// Obtener por ID
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "ID inválido" });
    }
    const evento = await Event.findById(req.params.id);
    if (!evento) return res.status(404).json({ message: "Evento no encontrado" });
    res.json({ evento });
  } catch (err) {
    res.status(500).json({ message: "Error al buscar evento", details: err.message });
  }
});

// Actualizar evento
router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "ID inválido" });
    }
    const updated = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Evento no encontrado" });
    res.json({ message: "Evento actualizado", data: updated });
  } catch (err) {
    res.status(500).json({ message: "Error al actualizar evento", details: err.message });
  }
});

// Eliminar evento
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "ID inválido" });
    }
    const deleted = await Event.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Evento no encontrado" });
    res.json({ message: "Evento eliminado", data: deleted });
  } catch (err) {
    res.status(500).json({ message: "Error al eliminar evento", details: err.message });
  }
});

export default router;

