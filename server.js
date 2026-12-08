const express = require("express");
const cors = require("cors");
const db = require("./db");
const port = process.env.PORT || 3000
const app = express();

app.use(express.json());
app.use(cors());

app.post("/signUp", (req, res) => {
  const { email, password } = req.body;

  const mysql = "INSERT INTO account(email, password) VALUES (?, ?)";
  db.query(mysql, [email, password], (err, result) => {
    if (err) {
      return res.json({
        message: "gagal daftar akun",
      });
    }

    res.json({
      message: "berhasil daftar akun",
    });
  });
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const mysql = "SELECT * FROM account WHERE email = ? AND password = ?";
  db.query(mysql, [email, password], (err, result) => {
    if (err) {
      return res.json({
        message: "gagal login akun",
      });
    }

    res.json({
      message: "berhasil login akun",
    });
  });
});

app.listen(port, () =>{
  console.log("server berjalan di port", port)
})