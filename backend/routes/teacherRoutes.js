const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const teacherController = require('../controllers/teacherController');

// Configure how files are saved
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); 
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// Use upload.single('image') - 'image' must match frontend formData.append
router.get('/', teacherController.getAllTeachers);
router.post('/', upload.single('image'), teacherController.addTeacher); 
router.put('/:id', upload.single('image'), teacherController.updateTeacher);
router.delete('/:id', teacherController.deleteTeacher);

module.exports = router;