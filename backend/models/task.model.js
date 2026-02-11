import mongoose, { Schema } from "mongoose";

const todoSchema = new mongoose.Schema({
    text:{
        type: String,
        required: true,
    },
    completed: {
        type: Boolean,
        default: false
    }
})

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description:{
        type: String,
    },
    priority: {
        type: String,
        enum: ["Low", "Medium", "High"],
        default: "Medium"
    },
    status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"], 
        default: "Pending"
    },
    dueDate: {
        type: Date,
        required: true,
    },
    assignedTo: [
        {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    ],
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "User"
    },
    attachments: [String],
    todoChecklist: 
        [todoSchema],
    progress: {
        type: Number,
        default: 0
    }
}, {timestamps: true})

const Todo = mongoose.model("Todo", todoSchema)
const Task = mongoose.model("Task", taskSchema)


export { Todo, Task }