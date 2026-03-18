import express from "express";
import cors from "cors";
import taskRoutes from "./routes/task.routes";

const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use(taskRoutes);

// test route
app.get("/", (req, res) => {
    res.send("Task Manager API Running");
});

export default app;
