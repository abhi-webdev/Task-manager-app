import express from "express"
import { adminOnly, protect } from "../middlewares/auth.middleware.js"
import {  getUserById, getUsers } from "../controllers/user.controller.js"


const router = express.Router()
// user management route

router.get("/", protect, adminOnly, getUsers)
router.get("/:id", protect, getUserById)

export default router