import { Request, Response } from "express";

const tasks = [
    { id: 1, title: "Learn Node.js", completed: false },
    { id: 2, title: "Build Task Manager", completed: false }
];

export const getTasks = (req: Request, res: Response) => {
  res.json(tasks);
};

export const createTask = (req: Request, res: Response) => {
    const { title } = req.body;

    if (!title || title.trim() === "") {
        return res.status(400).json({ message: "Title is required" });
    }

    const normalizedTitle = title.trim().toLowerCase();

    const isDuplicate = tasks.some(
        task => task.title.trim().toLowerCase() === normalizedTitle
    );

    if(isDuplicate){
        return res.status(400).json({message: "Task already exists"});
    }

    const newTask = {
        id: Date.now(),
        title: title.trim(),
        completed: false
    };

    tasks.push(newTask);   // THIS IS THE KEY LINE

    res.status(201).json(newTask);
};

export const deleteTask = (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const index = tasks.findIndex(task => task.id === id);

    if(index === -1){
        return res.status(404).json({message: "Task not found"});
    }

    const deletedTask = tasks.splice(index, 1);

    res.json({ message: "Task deleted" });
};

export const updateTask = (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const { title, completed } = req.body;

    console.log("PARAM ID:", req.params.id);
    console.log("PARSED ID:", id);
    console.log("BODY:", req.body);

    const updatedTask = tasks.find(task => task.id === id);

    if(!updatedTask){
        return res.status(404).json({message: "Task not found"});
    }

    if(title !== undefined) updatedTask.title = title;
    if (completed !== undefined) updatedTask.completed = completed;

    res.json(updatedTask);
};