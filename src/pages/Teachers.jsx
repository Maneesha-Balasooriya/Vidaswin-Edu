import React, { useState, useEffect } from "react";
import axios from 'axios';

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [hoveredStat, setHoveredStat] = useState(null);
  const [hoveredBadge, setHoveredBadge] = useState(null);

  const textColor = "rgba(100, 255, 218, 1)";
  const textColorLight = "rgba(100, 255, 218, 0.8)";
  const borderColor = "rgba(100, 255, 218, 0.3)";

  const API_BASE_URL = "http://localhost:5000";

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/teachers`);
        
        // SORTING LOGIC: Sort by ID in ascending order (First added = lowest ID)
        const sortedTeachers = res.data.sort((a, b) => a.id - b.id);
        
        setTeachers(sortedTeachers);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching teachers:", err);
        setLoading(false);
      }
    };
    fetchTeachers();
  }, []);

  if (loading) {
    return (
      <div style={{...styles.container, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
        <h2 style={{color: textColor}}>Loading Vidaswin Staff...</h2>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Header Section */}
      <div style={styles.header}>
        <h1 style={{...styles.headerTitle, color: textColor}}>Meet Our Vidaswin Staff</h1>
        <p style={{...styles.headerSubtitle, color: textColorLight}}>
          Dedicated educators committed to student success at VIDASWIN
        </p>
      </div>

      {/* Teacher Cards Grid */}
      <div style={styles.teachersGrid}>
        {teachers.map((teacher, index) => (
          <div 
            key={teacher.id || index} 
            style={{
              ...styles.teacherCard, 
              borderColor: hoveredCard === index ? 'rgba(100, 255, 218, 0.5)' : borderColor,
              transform: hoveredCard === index ? 'translateY(-10px)' : 'translateY(0)',
              boxShadow: hoveredCard === index 
                ? '0 20px 40px rgba(100, 255, 218, 0.2)' 
                : '0 10px 25px rgba(0, 0, 0, 0.3)',
              borderWidth: '1px',
              borderStyle: 'solid',
            }}
            onMouseEnter={() => setHoveredCard(index)}
            onMouseLeave={() => setHoveredCard(null)}
            className="teacher-card"
          >
            {/* Teacher Image */}
            <div style={styles.imageContainer}>
              <img 
                src={teacher.image_url ? `${API_BASE_URL}${teacher.image_url}` : (teacher.img || "")} 
                alt={teacher.name}
                style={{
                  ...styles.teacherImage,
                  transform: hoveredCard === index ? 'scale(1.1)' : 'scale(1)'
                }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='rgba(100, 255, 218, 0.1)'%3E%3Ccircle cx='50' cy='40' r='20'/%3E%3Cpath d='M30,85 Q50,65 70,85' stroke='rgba(100, 255, 218, 0.3)' stroke-width='8' fill='none'/%3E%3C/svg%3E";
                }}
              />
              <div style={styles.imageOverlay}></div>
            </div>

            {/* Teacher Info */}
            <div style={styles.teacherInfo}>
              <h3 style={{
                ...styles.teacherName, 
                color: textColor,
                transform: hoveredCard === index ? 'scale(1.02)' : 'scale(1)'
              }}>
                {teacher.name}
              </h3>
              
              <div 
                style={{
                  ...styles.subjectBadge, 
                  color: '#0a192f', 
                  borderColor: borderColor,
                  background: hoveredBadge === index 
                    ? 'rgba(100, 255, 218, 1)' 
                    : 'rgba(100, 255, 218, 0.9)',
                  transform: hoveredBadge === index ? 'scale(1.05)' : 'scale(1)'
                }}
                onMouseEnter={() => setHoveredBadge(index)}
                onMouseLeave={() => setHoveredBadge(null)}
                className="subject-badge"
              >
                {teacher.subject}
              </div>
              
              <div style={{
                ...styles.qualification, 
                borderColor: borderColor,
                transform: hoveredCard === index ? 'scale(1.02)' : 'scale(1)'
              }}>
                <div style={{
                  ...styles.degreeIcon, 
                  color: textColor,
                  animation: 'sway 2s infinite ease-in-out'
                }}>
                  🎓
                </div>
                <div style={{...styles.degreeText, color: textColorLight}}>
                  {teacher.degree}
                </div>
              </div>

              <div style={{
                ...styles.experience, 
                borderColor: borderColor,
                animationDelay: `${index * 0.1}s`
              }} className="experience-fade-in">
                <span style={{
                  ...styles.experienceIcon, 
                  color: textColor,
                  animation: 'sparkle 2s infinite'
                }}>
                  ✨
                </span>
                <span style={{...styles.experienceText, color: textColorLight}}>
                  {getTeachingStyle(teacher.subject)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Stats Section */}
      <div style={styles.statsSection}>
        {[
          { number: teachers.length.toString(), label: "Expert Staff" },
          { number: "10+", label: "Years Combined Experience" },
          { number: "100%", label: "Student-Focused" }
        ].map((stat, idx) => (
          <div 
            key={`stat-${idx}`}
            style={{
              ...styles.statCard, 
              borderColor: hoveredStat === idx ? 'rgba(100, 255, 218, 0.5)' : borderColor,
              transform: hoveredStat === idx ? 'translateY(-5px)' : 'translateY(0)',
              boxShadow: hoveredStat === idx 
                ? '0 10px 25px rgba(100, 255, 218, 0.3)' 
                : '0 4px 6px rgba(0, 0, 0, 0.3)',
              borderWidth: '1px',
              borderStyle: 'solid',
            }}
            onMouseEnter={() => setHoveredStat(idx)}
            onMouseLeave={() => setHoveredStat(null)}
            className="stat-card"
          >
            <div style={{
              ...styles.statNumber, 
              color: textColor,
              animation: `pulse 2s infinite ${idx * 0.3}s`
            }}>
              {stat.number}
            </div>
            <div style={{...styles.statLabel, color: textColorLight}}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        @keyframes sway {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(5deg); }
          75% { transform: rotate(-5deg); }
        }
        @keyframes sparkle {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.2); }
        }
        .teacher-card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          animation: fadeInUp 0.6s ease-out both;
        }
        .subject-badge { transition: all 0.2s ease; cursor: pointer; }
        .stat-card { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); animation: fadeInUp 0.6s ease-out 0.8s both; }
        .experience-fade-in { animation: fadeInUp 0.5s ease-out both; }
        
        @media (max-width: 768px) {
          .teachers-grid { grid-template-columns: 1fr; gap: 1.5rem; }
          .stats-section { flex-direction: column; align-items: center; }
          .stat-card { width: 100%; max-width: 300px; }
        }
      `}</style>
    </div>
  );
}

function getTeachingStyle(subject) {
  const s = subject?.toLowerCase() || "";
  if (s.includes("science")) return "Interactive & Experimental Learning";
  if (s.includes("math")) return "Conceptual & Problem-Solving Approach";
  if (s.includes("english")) return "Communication & Practical Language Skills";
  if (s.includes("sinhala")) return "Cultural & Literary Excellence";
  if (s.includes("scholarship")) return "Exam-Focused & Strategic Learning";
  return "Personalized & Effective Teaching Methods";
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0a192f 0%, #172a45 100%)',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    padding: '2rem 1rem',
    overflow: 'hidden'
  },
  header: { textAlign: 'center', marginBottom: '3rem', padding: '0 1rem' },
  headerTitle: { fontSize: '2.5rem', fontWeight: '700', marginBottom: '1rem', textShadow: '0 2px 10px rgba(100, 255, 218, 0.3)' },
  headerSubtitle: { fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' },
  teachersGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto', padding: '1rem' },
  teacherCard: { background: 'rgba(23, 42, 69, 0.8)', borderRadius: '20px', overflow: 'hidden', transition: 'all 0.3s ease', cursor: 'pointer' },
  imageContainer: { position: 'relative', height: '250px', overflow: 'hidden', borderRadius: '20px 20px 0 0' },
  teacherImage: { width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' },
  imageOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to top, rgba(10, 25, 47, 0.7), transparent)' },
  teacherInfo: { padding: '1.5rem' },
  teacherName: { fontSize: '1.5rem', fontWeight: '600', marginBottom: '0.75rem', transition: 'transform 0.3s ease' },
  subjectBadge: { display: 'inline-block', padding: '0.4rem 1rem', borderRadius: '20px', fontSize: '0.9rem', fontWeight: '600', marginBottom: '1rem', border: '1px solid' },
  qualification: { display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '1rem', padding: '0.75rem', background: 'rgba(100, 255, 218, 0.1)', borderRadius: '12px', border: '1px solid', transition: 'transform 0.2s ease' },
  degreeIcon: { fontSize: '1.25rem', flexShrink: 0 },
  degreeText: { fontSize: '0.9rem', lineHeight: '1.5' },
  experience: { display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem', background: 'rgba(100, 255, 218, 0.1)', borderRadius: '8px', marginTop: '0.5rem', border: '1px solid' },
  experienceIcon: { fontSize: '1rem' },
  experienceText: { fontSize: '0.85rem', fontWeight: '500' },
  statsSection: { display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '3rem', flexWrap: 'wrap', padding: '2rem 1rem' },
  statCard: { textAlign: 'center', padding: '1.5rem 2rem', background: 'rgba(23, 42, 69, 0.8)', borderRadius: '16px', minWidth: '200px', transition: 'all 0.3s ease', cursor: 'pointer' },
  statNumber: { fontSize: '2.5rem', fontWeight: '700', marginBottom: '0.5rem' },
  statLabel: { fontSize: '1rem', fontWeight: '500' }
};