import Blog from "../models/Blog.js";

export const createBlog = async (req, res) => {
  try {
    const { title, description, content, image } = req.body;

    // Check required fields
    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content are required"
      });
    }

    // req.user comes from verifytoken
    const author = req.user.id;

    const newBlog = await Blog.create({
      title,
      description,
      content,
      image,
      author
    });

    res.status(201).json({
      message: "Blog created successfully",
      blog: newBlog
    });

  } catch (error) {
    console.error("Create blog error:", error);
    res.status(500).json({
      message: "Server error while creating blog",
      error: error.message
    });
  }
};


// Get All Blogs
export const getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().populate("author", "name email");

    res.json({
      success: true,
      blogs: blogs
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyBlogs = async (req, res) => {
  try {
    const userId = req.user.id;

    const blogs = await Blog.find({ author: userId }).populate("author", "name email");

    res.status(200).json({ blogs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching your blogs" });
  }
};




// Update Blog
export const updateBlog = async (req, res) => {
    try {
        const blogId = req.params.id;
        const { title, content } = req.body;

        const updatedBlog = await Blog.findByIdAndUpdate(
            blogId,
            { title, content },
            { new: true }
        );

        if (!updatedBlog) {
            return res.status(404).json({ message: "Blog not found" });
        }

        res.status(200).json({ message: "Blog updated", blog: updatedBlog });
    } catch (error) {
        res.status(500).json({ message: "Error updating blog" });
    }
};

// Delete Blog
export const deleteBlog = async (req, res) => {
    try {
        const blogId = req.params.id;

        const deletedBlog = await Blog.findByIdAndDelete(blogId);

        if (!deletedBlog) {
            return res.status(404).json({ message: "Blog not found" });
        }

        res.status(200).json({ message: "Blog deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting blog" });
    }
};
