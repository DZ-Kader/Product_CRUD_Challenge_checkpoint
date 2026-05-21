const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const { connectMongo } = require("./config/db");

const noSQLController = require("./controllers/NoSQLcontroller");
const sqlController = require("./controllers/SQLcontroller");

const app = express();

app.use(express.json());

connectMongo();


// MongoDB Routes

app.post("/mongo/products", noSQLController.createProduct);

app.get("/mongo/products", noSQLController.getProducts);

app.get("/mongo/products/:id", noSQLController.getProduct);

app.put("/mongo/products/:id", noSQLController.updateProduct);

app.delete("/mongo/products/:id", noSQLController.deleteProduct);


// MySQL Routes

app.post("/sql/products", sqlController.createSQLProduct);

app.get("/sql/products", sqlController.getSQLProducts);

app.get("/sql/products/:id", sqlController.getSQLProduct);

app.put("/sql/products/:id", sqlController.updateSQLProduct);

app.delete("/sql/products/:id", sqlController.deleteSQLProduct);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});