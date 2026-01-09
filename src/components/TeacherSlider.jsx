import React, { useEffect, useState } from "react";
import axios from "axios";

export default function TeacherSlider() {
  const [teachers, setTeachers] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const API_BASE_URL = "http://localhost:5000";

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/teachers`);
        // Sort by ID so the first added shows first
        const sortedData = res.data.sort((a, b) => a.id - b.id);
        setTeachers(sortedData);
        setLoading(false);
      } catch (err) {
        console.error("Slider Fetch Error:", err);
        setLoading(false);
      }
    };
    fetchTeachers();
  }, []);

  useEffect(() => {
    if (teachers.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === teachers.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [teachers]);

  if (loading) return <div style={{ color: "#64ffda" }}>Loading Staff...</div>;
  if (teachers.length === 0) return null;

  const currentTeacher = teachers[currentIndex];

  return (
    <div style={styles.sliderWrapper}>
      <div style={styles.card}>
        <div style={styles.imageContainer}>
          <img
            // Matching the logic from your Teachers.jsx
            src={currentTeacher.image_url ? `${API_BASE_URL}${currentTeacher.image_url}` : (currentTeacher.img || "")}
            alt={currentTeacher.name}
            style={styles.image}
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/300x400?text=No+Image";
            }}
          />
        </div>
        <div style={styles.info}>
          <h3 style={styles.name}>{currentTeacher.name}</h3>
          <p style={styles.subject}>{currentTeacher.subject}</p>
          <p style={styles.degree}>{currentTeacher.degree}</p>
        </div>
      </div>

      <div style={styles.dots}>
        {teachers.map((_, index) => (
          <div
            key={index}
            style={{
              ...styles.dot,
              backgroundColor: index === currentIndex ? "#64ffda" : "rgba(100, 255, 218, 0.3)",
              width: index === currentIndex ? '20px' : '10px',
            }}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  sliderWrapper: { width: '100%', maxWidth: '400px', margin: '0 auto' },
  card: {
    background: 'rgba(23, 42, 69, 0.9)',
    borderRadius: '20px',
    overflow: 'hidden',
    border: '1px solid rgba(100, 255, 218, 0.3)',
    boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
  },
  imageContainer: { width: '100%', height: '300px' },
  image: { width: '100%', height: '100%', objectFit: 'cover' },
  info: { padding: '20px', textAlign: 'center' },
  name: { color: '#64ffda', fontSize: '1.4rem', margin: '0 0 5px 0' },
  subject: { color: '#ffffff', fontSize: '1rem', margin: '0 0 5px 0', opacity: 0.9 },
  degree: { color: 'rgba(100, 255, 218, 0.7)', fontSize: '0.85rem', margin: 0 },
  dots: { display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '15px' },
  dot: { height: '10px', borderRadius: '5px', transition: 'all 0.3s ease' }
};