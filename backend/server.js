import express from "express";
import cors from "cors";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(cors());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// storage config
const storage = multer.diskStorage({
  destination: path.join(__dirname, "uploads"),
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});
const upload = multer({ storage });

// serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// health check
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// upload endpoint
app.post("/upload", upload.single("image"), (req, res) => {
  res.json({
    message: "Upload berhasil",
    imageUrl: `http://localhost:3000/uploads/${req.file.filename}`
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
