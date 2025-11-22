export const isAdmin = (req, res, next) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ msg: "Access denied - Admin only" });
    }
    next();
  } catch (err) {
    res.status(500).json({ msg: "Server error in isAdmin middleware" });
  }
};
