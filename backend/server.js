const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const fs = require('fs');
require('dotenv').config(); 
const db = require('./db/index'); 

const userRoutes = require('./routes/userRoutes');
const teacherRoutes = require('./routes/teacherRoutes');
const subjectRoutes = require('./routes/subjectRoutes');

const app = express();
app.use(cors()); 
app.use(express.json()); 
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- MULTER CONFIG FOR GALLERY ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = './uploads/gallery';
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});
const upload = multer({ storage });

// --- GALLERY API ROUTES ---

// Fetch all galleries with their nested photos
app.get('/api/galleries', async (req, res) => {
  try {
    const result = await db.query(`
      SELECT g.*, 
      COALESCE(json_agg(p.* ORDER BY p.created_at DESC) FILTER (WHERE p.id IS NOT NULL), '[]') as images
      FROM galleries g
      LEFT JOIN photos p ON g.id = p.gallery_id
      GROUP BY g.id
      ORDER BY g.created_at DESC
    `);
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Create a new Gallery Category
app.post('/api/galleries', async (req, res) => {
  const { title, categoryKey, description, eventDate, icon } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO galleries (title, category_key, description, event_date, icon) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [title, categoryKey, description, eventDate, icon]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Upload a photo to a gallery
app.post('/api/galleries/:id/photos', upload.single('image'), async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;
  const imgUrl = `http://localhost:5000/uploads/gallery/${req.file.filename}`;
  try {
    const result = await db.query(
      'INSERT INTO photos (gallery_id, title, description, img_url) VALUES ($1, $2, $3, $4) RETURNING *',
      [id, title, description, imgUrl]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Delete a photo
app.delete('/api/photos/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM photos WHERE id = $1', [req.params.id]);
    res.sendStatus(200);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Delete a gallery (and all its photos)
app.delete('/api/galleries/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM galleries WHERE id = $1', [req.params.id]);
    res.sendStatus(200);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.use('/api/users', userRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/subjects', subjectRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));