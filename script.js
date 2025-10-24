//● Use JavaScript to validate the form before submission:
//First Name and Last Name must be alphanumeric and max 20 characters.
//Email must follow the correct email format.
//Phone Number must be exactly 10 digits and numeric.
//Eircode must start with a number, be alphanumeric, and exactly 6 characters.

const mysql = require("mysql");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "123456",
  database: "my_database"
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("✅ Connected to MySQL database.");
});


