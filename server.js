const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

/* =========================
   TAMBAH DATA PASIEN
========================= */
app.post("/pasien", (req, res) => {
  const { nama, umur, penyakit } = req.body;

  const sql = "INSERT INTO pasien (nama, umur, penyakit) VALUES (?, ?, ?)";

  db.query(sql, [nama, umur, penyakit], (err, result) => {
    if (err) {
      res.status(500).json(err);
    } else {
      res.json({ message: "Data berhasil disimpan!" });
    }
  });
});

/* =========================
   AMBIL DATA PASIEN
========================= */
app.get("/pasien", (req, res) => {
  const sql = "SELECT * FROM pasien";

  db.query(sql, (err, result) => {
    if (err) {
      res.status(500).json(err);
    } else {
      res.json(result);
    }
  });
});

app.listen(3000, () => {
  console.log("Server jalan di http://localhost:3000");
});