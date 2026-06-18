const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// GET /api/tasks — fetch all tasks, newest first
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch tasks', error: err.message });
  }
});

// POST /api/tasks — create a new task
router.post('/', async (req, res) => {
  const { title, description, dueDate } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({ message: 'Title is required' });
  }

  try {
    const task = new Task({
      title: title.trim(),
      description: description?.trim() || '',
      dueDate: dueDate || null,
    });
    const savedTask = await task.save();
    res.status(201).json(savedTask);
  } catch (err) {
    res.status(400).json({ message: 'Failed to create task', error: err.message });
  }
});

// PUT /api/tasks/:id — update title, description, dueDate
router.put('/:id', async (req, res) => {
  const { title, description, dueDate } = req.body;

  if (title !== undefined && title.trim() === '') {
    return res.status(400).json({ message: 'Title cannot be empty' });
  }

  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      {
        ...(title !== undefined && { title: title.trim() }),
        ...(description !== undefined && { description: description.trim() }),
        ...(dueDate !== undefined && { dueDate: dueDate || null }),
      },
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json(updatedTask);
  } catch (err) {
    res.status(400).json({ message: 'Failed to update task', error: err.message });
  }
});

// PATCH /api/tasks/:id/toggle — toggle completed status
router.patch('/:id/toggle', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    task.completed = !task.completed;
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(400).json({ message: 'Failed to toggle task', error: err.message });
  }
});

// DELETE /api/tasks/:id — delete a task
router.delete('/:id', async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);
    if (!deletedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.json({ message: 'Task deleted successfully', id: req.params.id });
  } catch (err) {
    res.status(400).json({ message: 'Failed to delete task', error: err.message });
  }
});

module.exports = router;
