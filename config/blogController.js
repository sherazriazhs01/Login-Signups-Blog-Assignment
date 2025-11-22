// import Blog from "../models/Blog.js";

// // Update Blog
// export const updateBlog = async (req, res) => {
//   const { id } = req.params;

//   const blog = await Blog.findById(id);
//   if (!blog) return res.status(404).json({ msg: "Blog not found" });

//   // Writer OR Admin can update
//   if (blog.author.toString() !== req.user.id && req.user.role !== "admin") {
//     return res.status(403).json({ msg: "Not allowed!" });
//   }

//   const updated = await Blog.findByIdAndUpdate(id, req.body, { new: true });
//   res.json(updated);
// };

// // Delete Blog
// export const deleteBlog = async (req, res) => {
//   const { id } = req.params;

//   const blog = await Blog.findById(id);
//   if (!blog) return res.status(404).json({ msg: "Blog not found" });

//   // Writer OR Admin can delete
//   if (blog.author.toString() !== req.user.id && req.user.role !== "admin") {
//     return res.status(403).json({ msg: "Not allowed!" });
//   }

//   await Blog.findByIdAndDelete(id);
//   res.json({ msg: "Blog deleted successfully" });
// };
