import { AppError } from "../utils/appError.js";
import { COOKIE_NAME, verifyToken } from "../utils/token.js";
import { findById } from "../models/userModel.js";

export async function protect(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];

  if (!token) {
    return next(new AppError("Not logged in", 401));
  }

  try {
    const decoded = verifyToken(token);
    const user = await findById(decoded.id);

    if (!user) {
      return next(new AppError("User no longer exists", 401));
    }

    req.userId = user.id;
    req.user = user;

    next();
  } catch (error) {
    if (error instanceof AppError) {
      return next(error);
    }

    next(new AppError("Invalid or expired token", 401));
  }
}
