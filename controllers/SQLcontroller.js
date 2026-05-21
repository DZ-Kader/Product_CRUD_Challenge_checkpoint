const { mysqlConnection } = require("../config/db");

exports.createSQLProduct = (req, res) => {
  const { name, price, category, inStock } = req.body;

  const sql =
    "INSERT INTO products (name, price, category, inStock) VALUES (?, ?, ?, ?)";

  mysqlConnection.query(
    sql,
    [name, price, category, inStock],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      res.status(201).json({
        message: "Product created",
        id: result.insertId,
      });
    }
  );
};

exports.getSQLProducts = (req, res) => {
  mysqlConnection.query("SELECT * FROM products", (err, results) => {
    if (err) {
      return res.status(500).json({ message: err.message });
    }

    res.json(results);
  });
};

exports.getSQLProduct = (req, res) => {
  mysqlConnection.query(
    "SELECT * FROM products WHERE id = ?",
    [req.params.id],
    (err, results) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      res.json(results[0]);
    }
  );
};

exports.updateSQLProduct = (req, res) => {
  const { name, price, category, inStock } = req.body;

  const sql =
    "UPDATE products SET name=?, price=?, category=?, inStock=? WHERE id=?";

  mysqlConnection.query(
    sql,
    [name, price, category, inStock, req.params.id],
    (err) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      res.json({ message: "Product updated" });
    }
  );
};

exports.deleteSQLProduct = (req, res) => {
  mysqlConnection.query(
    "DELETE FROM products WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      res.json({ message: "Product deleted" });
    }
  );
};