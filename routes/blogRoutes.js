import express from "express";
import { createBlog, getBlogs, updateBlog, deleteBlog } from "../controllers/blogController.js";
import { verifytoken } from "../middleware/auth.js";

const router = express.Router();

// Blog create karne ke liye protected route
router.post("/create", verifytoken, createBlog);

// Sare blogs fetch karne ke liye public route
// router.get("/all", getBlogs);
router.get("/myblogs", verifytoken, async (req, res) => {
  try {
    const blogs = await blogs.find({ author: req.user.id });
    res.json({ blogs });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
});

router.put("/update/:id", verifytoken, updateBlog);
router.delete("/delete/:id", verifytoken, deleteBlog);


export default router;
