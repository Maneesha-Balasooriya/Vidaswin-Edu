const db = require('../db');

exports.getUsers = async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM users'); // Assumes you have a 'users' table
    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};