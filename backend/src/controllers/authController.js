import bcrypt from "bcryptjs";
import { AppError } from "../utils/appError.js";
import { validateLogin, validateRegister } from "../utils/validator.js";
import {
  COOKIE_NAME,
  cookieOptions,
  clearCookieOptions,
  signToken,
} from "../utils/token.js";
import { createUser, findByEmail, findById } from "../models/userModel.js";

export async function register(req, res) {
  const validationError = validateRegister(req.body);

  if (validationError) {
    throw new AppError(validationError, 400);
  }

  // Every public registration must include a profile picture.
  if (!req.file) {
    throw new AppError("Please upload a profile picture to register.", 400);
  }

  const name = req.body.name.trim();
  const email = req.body.email.trim().toLowerCase();

  // Public registration supports students and teachers only.
  const role = req.body.role === "teacher" ? "teacher" : "student";

  const existing = await findByEmail(email);

  if (existing) {
    throw new AppError("Email already registered", 409);
  }

  const passwordHash = await bcrypt.hash(req.body.password, 10);

  const avatarUrl = `/uploads/avatars/${req.file.filename}`;

  const user = await createUser(name, email, passwordHash, role, avatarUrl);

  res.status(201).json({
    message: "Registered successfully",
    user,
  });
}

export async function login(req, res) {
  const validationError = validateLogin(req.body);
  if (validationError) {
    throw new AppError(validationError, 400);
  }

  const email = req.body.email.trim().toLowerCase();
  const user = await findByEmail(email);
  const passwordMatches = user
    ? await bcrypt.compare(req.body.password, user.password_hash)
    : false;

  if (!user || !passwordMatches) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = signToken(user.id);
  res.cookie(COOKIE_NAME, token, cookieOptions);
  res.json({
    message: "Logged in successfully",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      created_at: user.created_at,
    },
  });
}

export async function me(req, res) {
  const user = await findById(req.userId);

  if (!user) {
    throw new AppError("User no longer exists", 401);
  }

  res.json({ user });
}

export function logout(req, res) {
  res.clearCookie(COOKIE_NAME, clearCookieOptions);
  res.json({ message: "Logged out successfully" });
}
