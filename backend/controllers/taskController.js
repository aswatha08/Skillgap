const asyncHandler = require("express-async-handler");
const Task = require("../models/Task");
const User = require("../models/User");

// CREATE TASK
const createTask = asyncHandler(async (req, res) => {

    const { title, description, status, priority, dueDate, user } = req.body;

    const existingUser = await User.findById(user);

    if (!existingUser) {
        res.status(404);
        throw new Error("User not found");
    }

    const task = await Task.create({
        title,
        description,
        status,
        priority,
        dueDate,
        user
    });

    res.status(201).json({
        success: true,
        message: "Task created successfully",
        data: task
    });
});

// GET ALL TASKS
const getTasks = asyncHandler(async (req, res) => {

    const tasks = await Task.find().populate("user", "name email");

    res.status(200).json({
        success: true,
        count: tasks.length,
        data: tasks
    });
});

// GET SINGLE TASK
const getTaskById = asyncHandler(async (req, res) => {

    const task = await Task.findById(req.params.id)
        .populate("user", "name email");

    if (!task) {
        res.status(404);
        throw new Error("Task not found");
    }

    res.status(200).json({
        success: true,
        data: task
    });
});

// UPDATE TASK
const updateTask = asyncHandler(async (req, res) => {

    const task = await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new: true,
            runValidators: true
        }
    );

    if (!task) {
        res.status(404);
        throw new Error("Task not found");
    }

    res.status(200).json({
        success: true,
        message: "Task updated successfully",
        data: task
    });
});

// DELETE TASK
const deleteTask = asyncHandler(async (req, res) => {

    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
        res.status(404);
        throw new Error("Task not found");
    }

    res.status(200).json({
        success: true,
        message: "Task deleted successfully"
    });
});

module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
};