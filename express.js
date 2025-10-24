const express = require('express');
const bodyParser = require("body-parser");
const path = require('path');
const mysql = require("mysql");

const app = express();
const PORT = 3001;//port and is giving error i want to cry
app.listen(PORT, '0.0.0.0', () => {
  console.log('Server running on http://localhost:3001');
});

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Route for the home page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'form.html'));
});


// Middleware to read form data
app.use(bodyParser.urlencoded({ extended: true }));

// MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",//MySQL username
  password: "123456",//MySQL password
  database: "my_database"//database name
});

// Connect to MySQL
db.connect((err) => {
  if (err) {
    console.log("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL database.");
  }
});

// Route to handle form submission
app.post("/submit", (req, res) => {
  const firstName = req.body.firstName;
  const lastName = req.body.lastName;
  const email = req.body.email;
  const phone = req.body.phone;
  const eircode = req.body.eircode;
  
  const sql = `
  INSERT INTO user_data (first_name, last_name, email, phone_number, eircode) VALUES (?, ?, ?, ?, ?)`;

  db.query(sql, [firstName, lastName, email, phone, eircode], (err, result) => {
    if (err) {
      console.log("❌ Failed to insert data:", err);
      res.send("❌ Error inserting data into database.");
    } else {
      console.log("✅ Data inserted successfully:", result.insertId);
      res.send("✅ Form submitted and data saved to MySQL database!");
    }
  });
});

