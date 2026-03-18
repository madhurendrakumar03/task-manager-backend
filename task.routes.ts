import express from "express";
import { getTasks, createTask, deleteTask, updateTask } from "../controllers/task.controller";

const router = express.Router();

// GET
router.get("/tasks", getTasks);

// POST
router.post("/tasks", createTask);

// DELETE
router.delete("/tasks/:id", deleteTask);

// PUT
router.put("/tasks/:id", updateTask);

export default router;