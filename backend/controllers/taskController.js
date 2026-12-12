const mongoose = require('mongoose');
const Task = require('../models/Task');

/**
 * Escape special regex characters so user search input is treated as literal text.
 */
function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Validate MongoDB ObjectId and return a 400 response if invalid.
 */
function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

/**
 * POST /api/tasks
 * Create a new task.
 */
async function createTask(req, res, next) {
  try {
    const { title, description, completed } = req.body || {};

    if (typeof title !== 'string' || title.trim().length === 0) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Task title is required and must be a non-empty string.',
      });
    }

    if (description !== undefined && typeof description !== 'string') {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Task description must be a string.',
      });
    }

    if (completed !== undefined && typeof completed !== 'boolean') {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Task completed status must be a boolean.',
      });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description !== undefined ? description.trim() : '',
      completed: completed !== undefined ? completed : false,
    });

    return res.status(201).json({
      message: 'Task created successfully',
      task,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/tasks
 * Retrieve all tasks, optionally filtered by ?search= or ?q= across title and description.
 */
async function getAllTasks(req, res, next) {
  try {
    const rawSearch = req.query.search ?? req.query.q;
    const filter = {};

    if (typeof rawSearch === 'string' && rawSearch.trim().length > 0) {
      const regex = new RegExp(escapeRegex(rawSearch.trim()), 'i');
      filter.$or = [{ title: regex }, { description: regex }];
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      count: tasks.length,
      tasks,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/tasks/:id
 * Retrieve a single task by ID.
 */
async function getTaskById(req, res, next) {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Invalid task ID format.',
      });
    }

    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Task with ID '${id}' was not found.`,
      });
    }

    return res.status(200).json({ task });
  } catch (err) {
    return next(err);
  }
}

/**
 * PATCH /api/tasks/:id
 * Partially update an existing task (title, description, completed).
 */
async function updateTask(req, res, next) {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Invalid task ID format.',
      });
    }

    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({
        error: 'Validation Error',
        message:
          'Invalid update data. Provide at least one valid field (title, description, or completed).',
      });
    }

    const allowedFields = ['title', 'description', 'completed'];
    const updates = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(body, field)) {
        updates[field] = body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        error: 'Validation Error',
        message:
          'Invalid update data. Provide at least one valid field (title, description, or completed).',
      });
    }

    if (Object.prototype.hasOwnProperty.call(updates, 'title')) {
      if (typeof updates.title !== 'string' || updates.title.trim().length === 0) {
        return res.status(400).json({
          error: 'Validation Error',
          message: 'Task title must be a non-empty string.',
        });
      }
      updates.title = updates.title.trim();
    }

    if (Object.prototype.hasOwnProperty.call(updates, 'description')) {
      if (typeof updates.description !== 'string') {
        return res.status(400).json({
          error: 'Validation Error',
          message: 'Task description must be a string.',
        });
      }
      updates.description = updates.description.trim();
    }

    if (Object.prototype.hasOwnProperty.call(updates, 'completed')) {
      if (typeof updates.completed !== 'boolean') {
        return res.status(400).json({
          error: 'Validation Error',
          message: 'Task completed status must be a boolean.',
        });
      }
    }

    const task = await Task.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!task) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Task with ID '${id}' was not found.`,
      });
    }

    return res.status(200).json({
      message: 'Task updated successfully',
      task,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * DELETE /api/tasks/:id
 * Delete a task by ID.
 */
async function deleteTask(req, res, next) {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Invalid task ID format.',
      });
    }

    const task = await Task.findByIdAndDelete(id);
    if (!task) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Task with ID '${id}' was not found.`,
      });
    }

    return res.status(200).json({
      message: 'Task deleted successfully',
      deletedTaskId: task.id,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
