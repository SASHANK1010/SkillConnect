import express from "express";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";
import { initDb } from "./src/config/initDb.js";
import authRoutes from "./src/routes/authRoutes.js";
import studentsRoutes from "./src/routes/studentRoute.js";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { protect } from "./src/middleware/authMiddleware.js";
import requestsRoutes from "./src/routes/requestRoute.js";
import profileRoutes from "./src/routes/profileRoute.js";
import skillsRoutes from "./src/routes/skillRoute.js";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(
  "/uploads",
  (req, res, next) => {
    if (req.path.startsWith("/attachments/")) {
      return res.status(404).json({
        message: "Attachment not found",
      });
    }

    next();
  },
  express.static(path.join(__dirname, "uploads")),
);
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(cookieParser());
app.use(logger);

app.get("/", (req, res) => {
  res.send("SkillConnect backend says hello");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is healthy",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/students", protect, studentsRoutes);
app.use("/api/requests", protect, requestsRoutes);
app.use("/api/profile", protect, profileRoutes);
app.use("/api/skills", protect, skillsRoutes);

app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`SkillConnect server started on port ${PORT}`);
    });
  } catch (error) {
    console.error("Could not start server:", error.message);
    process.exit(1);
  }
}

start();
