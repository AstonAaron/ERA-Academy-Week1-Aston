const express = require("express");
const db = require("./db");
const cors = require("cors");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

// Root route to see if server running
app.get("/", (req, res) => {
    res.send("Backend is running with MySQL");
});

//GET /students
app.get("/students", (req, res) => {
    const sql = "SELECT * FROM students";
    db.query(sql, (error, results) => {
        if (error) {
            console.error("Error getting students:", error);
            return res.status(500).json({ error: "failed to get students" });
        }
        res.json(results);
    });
});

//GET /classes
app.get("/classes", (req, res) => {
    const sql = "SELECT * FROM classes";
    db.query(sql, (error, results) => {
        if (error) {
            console.error("Error getting classes:", error);
            return res.status(500).json({ error: "failed to get classes" });
        }
        res.json(results);
    });
});

// GET /enrollments
app.get("/enrollments", (req, res) => {
    const sql =
        "SELECT students.first_name, students.last_name, classes.class_name, classes.teacher_name FROM enrollments JOIN students ON enrollments.student_id = students.id JOIN classes ON enrollments.class_id = classes.id";
    db.query(sql, (error, results) => {
        if (error) {
            console.error("Error getting enrollments:", error);
            return res.status(500).json({ error: "failed to get enrollments" });
        }
        res.json(results);
    });
});

app.listen(PORT, () => {
    console.log(`server running at http://localhost:${PORT}`);
});
