const mongoose = require("mongoose");
const mysql = require("mysql2");

const connectMongo = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");
  } catch (error) {
    console.log(error.message);
  }
};

const mysqlConnection = mysql.createConnection({
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
});

mysqlConnection.connect((err) => {
  if (err) {
    console.log(err.message);
  } else {
    console.log("MySQL Connected");
  }
});

module.exports = {
  connectMongo,
  mysqlConnection,
};