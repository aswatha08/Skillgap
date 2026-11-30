const asyncHandler = require("express-async-handler");
const User = require("../models/User");

// CREATE USER
const createUser = asyncHandler(async (req, res) => {

    const { name, email, role, skills } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        res.status(409);
        throw new Error("User already exists");
    }

    const user = await User.create({
        name,
        email,
        role,
        skills
    });

    res.status(201).json({
        success: true,
        message: "User created successfully",
        data: user
    });
});

// GET ALL USERS
const getUsers = asyncHandler(async (req, res) => {

    const users = await User.find();

    res.status(200).json({
        success: true,
        count: users.length,
        data: users
    });
});

// GET SINGLE USER
const getUserById = asyncHandler(async (req, res) => {

    const user = await User.findById(req.params.id);

    if (!user) {
        res.status(404);
        throw new Error("User not found");
    }

    res.status(200).json({
        success: true,
        data: user
    });
});

// UPDATE USER
const updateUser = asyncHandler(async (req, res) => {

    const user = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new: true,
            runValidators: true
        }
    );

    if (!user) {
        res.status(404);
        throw new Error("User not found");
    }

    res.status(200).json({
        success: true,
        message: "User updated successfully",
        data: user
    });
});

// DELETE USER
const deleteUser = asyncHandler(async (req, res) => {

    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
        res.status(404);
        throw new Error("User not found");
    }

    res.status(200).json({
        success: true,
        message: "User deleted successfully"
    });
});

module.exports = {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser
};