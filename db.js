const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // isi password mysql kamu
  database: "rumah_sakit"
});

db.connect((err) => {
  if (err) {
    console.log("Koneksi gagal:", err);
  } else {
    console.log("Koneksi database berhasil!");
  }
});

module.exports = db;