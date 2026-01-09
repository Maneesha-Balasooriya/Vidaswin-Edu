const db = require('../db/index');

// 1. GET ALL TEACHERS
exports.getAllTeachers = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM teachers ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching teachers:", err.message);
    res.status(500).json({ error: err.message });
  }
};

// 2. ADD NEW TEACHER (With PC File Upload)
exports.addTeacher = async (req, res) => {
  try {
    const { name, subject, degree } = req.body;
    
    // req.file comes from Multer in the routes file
    // We store the path string in the database
    const image_url = req.file ? `/uploads/${req.file.filename}` : null;

    const result = await db.query(
      "INSERT INTO teachers (name, subject, degree, image_url) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, subject, degree, image_url]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error adding teacher:", err.message);
    res.status(500).json({ error: "Database Error: " + err.message });
  }
};

// 3. UPDATE TEACHER
exports.updateTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, subject, degree } = req.body;
    
    let query;
    let params;

    if (req.file) {
      // If user uploaded a NEW photo from PC
      const image_url = `/uploads/${req.file.filename}`;
      query = "UPDATE teachers SET name=$1, subject=$2, degree=$3, image_url=$4 WHERE id=$5 RETURNING *";
      params = [name, subject, degree, image_url, id];
    } else {
      // If user is updating text only (keeping old photo)
      query = "UPDATE teachers SET name=$1, subject=$2, degree=$3 WHERE id=$4 RETURNING *";
      params = [name, subject, degree, id];
    }

    const result = await db.query(query, params);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Teacher not found" });
    }
    
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error updating teacher:", err.message);
    res.status(500).json({ error: "Update Error: " + err.message });
  }
};

// 4. DELETE TEACHER
exports.deleteTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query("DELETE FROM teachers WHERE id = $1 RETURNING *", [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Teacher not found" });
    }
    
    res.json({ message: "Teacher deleted successfully" });
  } catch (err) {
    console.error("Error deleting teacher:", err.message);
    res.status(500).json({ error: err.message });
  }
};