const mysql = require("mysql");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "login",
});

db.connect((err, result) => {
  if (err) {
      console.log("gagal");
  }
  console.log("succes");
});

module.exports = db;
