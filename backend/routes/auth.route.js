import express from "express"
import { getUserProfile, login, register, updateUserProfile } from "../controllers/auth.controller.js"
import { protect } from "../middlewares/auth.middleware.js"
import upload from "../middlewares/upload.middleware.js"

const router = express.Router()
// Auth Routes
router.post("/register", register)
router.post("/login", login)
router.get("/profile", protect, getUserProfile)
router.put("/profile", protect, updateUserProfile)


router.post("/upload-image", upload.single("image"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            message: "No file uploaded"
        })
    }

    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    res.status(200).json({
        imageUrl
    })
})

export default router
