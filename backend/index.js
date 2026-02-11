import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import cookieParser from "cookie-parser"

import path from "path"
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config()

const app = express()
const port = process.env.PORT || 3000
app.use(express.urlencoded({ extended: true }))
// app.use(cors({
//     origin: process.env.CLIENT_URL || "*",
//     credentials: true,
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     allowedHeaders: ["Content-Type", "Authorization"]
// }))

app.use(cors({
    origin: "http://localhost:5173", // or use process.env.CLIENT_URL if set
    credentials: true
}));
app.use(cookieParser())

//DB connectin 
import connectDB from "./db/db.js"
connectDB()


//miiddlewares
app.use(express.json())

//Routes
import authRoute from "./routes/auth.route.js"
import userRoute from "./routes/user.route.js"
import taskRoute from "./routes/task.route.js"
import reportRoute from "./routes/report.route.js"

app.use("/api/auth", authRoute)
app.use("/api/users", userRoute)
app.use("/api/tasks", taskRoute)
app.use("/api/reports", reportRoute)


// server upload folder 
app.use("/uploads", express.static(path.join(__dirname, "uploads")))


app.get("/", (req, res) => {
    res.send("Server is running")
})


app.listen(port, () => {
    console.log(`Server is running ${port}`)
})