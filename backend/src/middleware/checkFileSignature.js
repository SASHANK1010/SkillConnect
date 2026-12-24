import { readFile, unlink } from "fs/promises";
import path from "path";

export async function checkFileSignature(req, res, next) {
  if (!req.file) {
    return next();
  }

  try {
    const buffer = await readFile(req.file.path);
    const extension = path.extname(req.file.originalname).toLowerCase();

    const isJPEG =
      buffer.length >= 3 &&
      buffer[0] === 0xff &&
      buffer[1] === 0xd8 &&
      buffer[2] === 0xff;

    const isPNG =
      buffer.length >= 8 &&
      buffer
        .subarray(0, 8)
        .equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));

    const isWEBP =
      buffer.length >= 12 &&
      buffer.toString("ascii", 0, 4) === "RIFF" &&
      buffer.toString("ascii", 8, 12) === "WEBP";

    const validImage =
      (isJPEG && extension === ".jpg") ||
      (isJPEG && extension === ".jpeg") ||
      (isPNG && extension === ".png") ||
      (isWEBP && extension === ".webp");

    if (!validImage) {
      await unlink(req.file.path);

      const error = new Error(
        "Invalid image file. Please upload a genuine JPG, PNG or WEBP image.",
      );
      error.status = 400;

      return next(error);
    }

    next();
  } catch (error) {
    if (req.file?.path) {
      await unlink(req.file.path).catch(() => {});
    }

    next(error);
  }
}

export async function checkMaterialFileSignature(req, res, next) {
  if (!req.file) {
    return next();
  }

  try {
    const buffer = await readFile(req.file.path);
    const extension = path.extname(req.file.originalname).toLowerCase();

    // A genuine PDF file starts with %PDF-
    const isPDF =
      buffer.length >= 5 && buffer.toString("ascii", 0, 5) === "%PDF-";

    if (!isPDF || extension !== ".pdf") {
      await unlink(req.file.path);

      const error = new Error(
        "Invalid document. Please upload a genuine PDF file.",
      );
      error.status = 400;

      return next(error);
    }

    next();
  } catch (error) {
    if (req.file?.path) {
      await unlink(req.file.path).catch(() => {});
    }

    next(error);
  }
}
