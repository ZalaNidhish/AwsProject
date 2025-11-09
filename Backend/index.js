const express = require("express");
const app = express();
const { Pool } = require("pg");
const cors = require("cors");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.listen("5000", () => {
  console.log("hello world");
});

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "mydb",
  password: "postgres",
  port: 5432,
});

app.get("/", (req, res) => {
  res.send("hellooooo");
});

app.get("/api/users", async (req, res) => {
  const result = await pool.query("SELECT * FROM users");
  res.json(result.rows);
});

app.post("/api/add", async (req, res) => {
  const { name, email, age } = req.body;

  const result = await pool.query(
    "INSERT INTO users (name, email, age) VALUES ($1, $2, $3) RETURNING *",
    [name, email, age]
  );

  res.json(result.rows[0]);
});

app.post("/api/find", async (req, res) => {
  const { name } = req.body;

  const result = await pool.query("SELECT * FROM users WHERE name=$1", [name]);

  res.json(result.rows[0]);
});

app.post("/api/findedit", async (req, res) => {
  const { name } = req.body;

  const result = await pool.query("SELECT * FROM users WHERE name=$1", [name]);

  res.json(result.rows[0]);
});

app.post("/api/edit", async (req, res) => {
  const { id, name, email, age } = req.body;

  const result = await pool.query(
    "UPDATE users SET name=$1, email=$2, age=$3 WHERE id=$4 RETURNING *",
    [name, email, age, id]
  );

  res.json(result);
});

app.post("/api/delete", async (req, res) => {
  const { name } = req.body;

  const result = await pool.query("DELETE FROM users WHERE name=$1", [name]);

  res.json({ message: "User deleted", user: result.rows[0] });
});
