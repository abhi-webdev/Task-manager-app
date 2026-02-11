import {Task} from "../models/task.model.js";
import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";

export const getUsers = async (req, res) => {
  try {
    const users = await User.find({ role: "admin" }).select("-password");

    //Add task counts to each user
    const usersWithTaskCounts = await Promise.all(
      users.map(async (user) => {
        const pendingTasks = await Task.countDocuments({
            assignedTo: user._id,
            status: "Pending"
        });
        const inProgressTasks = await Task.countDocuments({
            assignedTo: user._id,
            status: "In progress"
        })
        const completeTasks = await Task.countDocuments({
            assignedTo: user._id,
            status: "Completed"
        })

        return {
            ...user._doc,
            pendingTasks,
            inProgressTasks,
            completeTasks
        }
      })
    );

    return res.status(200).json(usersWithTaskCounts);
  } catch (error) {
    console.log(error);
    return res.status(404).json({
        success: false,
        message: "All users not found"
    })
  }
};
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password")
    if (!user) {
        return res.status(401).json({
            message: "User not found"
        })
    }
    res.json(user)
  } catch (error) {
    console.log(error)
    return res.status(404).json({
        success: false,
        message: "getuserby id not found"
    })
  }
};

