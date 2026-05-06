require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// 1. Setup Folder & File Database
const uploadDir = path.join(__dirname, "uploads");
const dataFile = path.join(__dirname, "data.json");

if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);
// Buat file data.json jika belum ada
if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, JSON.stringify([]));

// 2. Serve static files (gambar)
app.use("/uploads", express.static("uploads"));

// 3. Setup Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "-")),
});
const upload = multer({ storage: storage });

// --- HELPER FUNCTIONS (UNTUK PERSISTENSI DATA) ---
const readData = () => {
  const jsonData = fs.readFileSync(dataFile, "utf-8");
  return JSON.parse(jsonData);
};

const writeData = (data) => {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
};

// --- ROUTES ---

// GET: Ambil Semua Data
app.get("/api/sarpras", (req, res) => {
  res.json(readData());
});

// GET: Ambil 1 Data per ID (PENTING UNTUK EDIT)
app.get("/api/sarpras/:id", (req, res) => {
  const items = readData();
  const item = items.find((i) => i.id === parseInt(req.params.id));
  if (item) res.json(item);
  else res.status(404).json({ message: "Data tidak ditemukan" });
});

// POST: Tambah Data (dengan Upload)
app.post("/api/sarpras", upload.single("image"), (req, res) => {
  const items = readData();
  const newItem = {
    id: Date.now(),
    namaBarang: req.body.namaBarang,
    peminjam: req.body.peminjam,
    jumlah: parseInt(req.body.jumlah),
    tanggal: req.body.tanggal,
    status: req.body.status,
    image: req.file ? `/uploads/${req.file.filename}` : null,
  };
  items.push(newItem);
  writeData(items); // Simpan ke file
  res.status(201).json(newItem);
});

// PUT: Perbaiki Update Data (with Upload)
app.put("/api/sarpras/:id", upload.single("image"), (req, res) => {
  const items = readData();
  const index = items.findIndex((i) => i.id === parseInt(req.params.id));

  if (index !== -1) {
    // Logika hapus gambar lama jika ada gambar baru (optional tapi bagus)
    if (req.file && items[index].image) {
      const oldImagePath = path.join(__dirname, items[index].image);
      if (fs.existsSync(oldImagePath)) fs.unlinkSync(oldImagePath);
    }

    const updatedItem = {
      id: parseInt(req.params.id),
      namaBarang: req.body.namaBarang,
      peminjam: req.body.peminjam,
      jumlah: parseInt(req.body.jumlah),
      tanggal: req.body.tanggal,
      status: req.body.status,
      // Pakai gambar baru jika upload, jika tidak pakai gambar lama
      image: req.file ? `/uploads/${req.file.filename}` : items[index].image,
    };
    items[index] = updatedItem;
    writeData(items); // Simpan ke file
    res.json(updatedItem);
  } else {
    res.status(404).json({ message: "Data tidak ditemukan" });
  }
});

// DELETE: Hapus Data & Gambar
app.delete("/api/sarpras/:id", (req, res) => {
  const items = readData();
  const index = items.findIndex((i) => i.id === parseInt(req.params.id));

  if (index !== -1) {
    // Hapus file gambar asli
    if (items[index].image) {
      const imagePath = path.join(__dirname, items[index].image);
      if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    }

    const filteredItems = items.filter((i) => i.id !== parseInt(req.params.id));
    writeData(filteredItems); // Simpan ke file
    res.json({ message: "Deleted" });
  } else {
    res.status(404).json({ message: "Data tidak ditemukan" });
  }
});

app.listen(PORT, () =>
  console.log(`Backend running on http://localhost:${PORT}`),
);
