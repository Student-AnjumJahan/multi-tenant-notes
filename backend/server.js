import express from "express"
import cors from "cors"
import connectDB from "./db/connect.js";
import dotenv from "dotenv"

import authRoutes from "./routes/auth.route.js"
import notesRoutes from "./routes/notes.route.js"
import tenantsRoutes from "./routes/tenants.route.js"

dotenv.config();


const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL || "*", // safer: put your frontend URL
    credentials: true
}));
app.use(express.json());

app.get("/", (req, res) => {
    res.send("HEyy")
})
// console.log("hello")


app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);
app.use("/api/tenant", tenantsRoutes);

await connectDB();

if (process.env.NODE_ENV !== "production") {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

export default server;