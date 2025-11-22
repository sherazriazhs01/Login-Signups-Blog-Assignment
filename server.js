import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

connectDB();

app.use("/api/users", userRoutes);

// import blogRoutes from "./routes/blogRoutes.js";
app.use("/api/blogs", blogRoutes);


app.get("/", (req, res) => res.send("backend is running"));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
