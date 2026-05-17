import express from "express";
import Task from "../models/Task.js";

const router = express.Router();


// GET all tasks
router.get("/", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});


// CREATE task
router.post("/", async (req, res) => {
  const task = new Task({
    title: req.body.title,
  });

  const saved = await task.save();
  res.json(saved);
});


// DELETE task
router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});


// TOGGLE task
router.put("/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);

  task.completed = !task.completed;

  const updated = await task.save();

  res.json(updated);
});

export default router;