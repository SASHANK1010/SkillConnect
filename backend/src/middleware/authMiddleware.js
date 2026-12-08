import { AppError } from "../utils/appError.js";
import { COOKIE_NAME, verifyToken } from "../utils/token.js";

export function protect(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];

  if (!token) {
    throw new AppError("Not logged in", 401);
  }

  try {
    const decoded = verifyToken(token);
    req.userId = decoded.id;
    next();
  } catch {
    throw new AppError("Invalid or expired token", 401);
  }
}
