import cookieParser from "cookie-parser"
import cors from "cors"
import express from "express"

import { userRoutes } from "./modules/user/user.routes"

export const app = express()

const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
}

app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use("/api/users", userRoutes)
