import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import { randomUUID } from "crypto";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const avatarStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.resolve(__dirname, "../../uploads/avatars"));
  },

  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();
    cb(null, `${randomUUID()}${extension}`);
  },
});

const imageFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, PNG and WEBP images are allowed."));
  }
};

export const uploadAvatar = multer({
  storage: avatarStorage,
  fileFilter: imageFilter,
  limits: {
    fileSize: 2 * 1024 * 1024,
  },
}).single("avatar");

const materialStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.resolve(__dirname, "../../uploads/materials"));
  },

  filename: (req, file, cb) => {
    cb(null, `${randomUUID()}.pdf`);
  },
});

const materialFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF documents are allowed."));
  }
};

export const uploadMaterial = multer({
  storage: materialStorage,
  fileFilter: materialFilter,
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
}).single("material");

const requestAttachmentStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.resolve(__dirname, "../../uploads/attachments"));
  },

  filename: (req, file, cb) => {
    cb(null, `${randomUUID()}.pdf`);
  },
});

const requestAttachmentFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF attachments are allowed."));
  }
};

export const uploadRequestAttachment = multer({
  storage: requestAttachmentStorage,
  fileFilter: requestAttachmentFilter,
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
}).single("attachment");
