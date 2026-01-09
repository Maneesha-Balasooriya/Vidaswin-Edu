const db = require('../db/index');

exports.getAllSubjects = async (req, res) => {
    try {
        const result = await db.query("SELECT * FROM subjects ORDER BY id ASC");
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.addSubject = async (req, res) => {
    try {
        const { name, description, teacher, category, grades, timetable, features } = req.body;
        const result = await db.query(
            "INSERT INTO subjects (name, description, teacher, category, grades, timetable, features) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *",
            [name, description, teacher, category, grades, JSON.stringify(timetable), features]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateSubject = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, teacher, category, grades, timetable, features } = req.body;
        const result = await db.query(
            "UPDATE subjects SET name=$1, description=$2, teacher=$3, category=$4, grades=$5, timetable=$6, features=$7 WHERE id=$8 RETURNING *",
            [name, description, teacher, category, grades, JSON.stringify(timetable), features, id]
        );
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteSubject = async (req, res) => {
    try {
        const { id } = req.params;
        await db.query("DELETE FROM subjects WHERE id = $1", [id]);
        res.json({ message: "Subject deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};