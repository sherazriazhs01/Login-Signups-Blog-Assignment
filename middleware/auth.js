import jwt from "jsonwebtoken";

export const verifytoken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ msg: "Unauthorized: No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;   // **IMPORTANT**
    next();
  } catch (err) {
    res.status(401).json({ msg: "Invalid token" });
  }
};
