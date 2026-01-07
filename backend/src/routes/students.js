import express from "express";
import db from "../db.js";

const router = express.Router();

// Add student
router.post("/", (req, res) => {
  const { name, email } = req.body;

  const sql = "INSERT INTO students (name, email) VALUES (?, ?)";
  db.query(sql, [name, email], (err) => {
    if (err) return res.status(500).json({ message: "Error adding student" });
    res.json({ message: "Student added successfully" });
  });
});

// Get students
router.get("/", (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching students" });
    res.json(results);
  });
});

// Delete student
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM students WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ message: "Error deleting student" });
    res.json({ message: "Student deleted" });
  });
});

export default router;
