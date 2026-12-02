import jwt from "jsonwebtoken";

// Runs before protected routes: is this a logged-in user?
export function requireUser(req, res, next) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Please log in again" });
  }
}
