const express = require('express');
const router = express.Router();
const db = require('../db/index');

// Get All Subjects
router.get('/', async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM subjects ORDER BY id DESC');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create Subject
router.post('/', async (req, res) => {
    try {
        const { name, description, teacher, category, grades, timetable } = req.body;
        // timetable is an object, Postgres JSONB handles it automatically
        const result = await db.query(
            "INSERT INTO subjects (name, description, teacher, category, grades, timetable) VALUES($1, $2, $3, $4, $5, $6) RETURNING *",
            [name, description, teacher, category, grades, timetable]
        );
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update Subject
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, teacher, category, grades, timetable } = req.body;
        await db.query(
            "UPDATE subjects SET name=$1, description=$2, teacher=$3, category=$4, grades=$5, timetable=$6 WHERE id=$7",
            [name, description, teacher, category, grades, timetable, id]
        );
        res.json({ message: "Subject updated successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete Subject
router.delete('/:id', async (req, res) => {
    try {
        await db.query("DELETE FROM subjects WHERE id = $1", [req.params.id]);
        res.json({ message: "Subject deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;