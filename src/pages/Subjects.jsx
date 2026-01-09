import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Subjects() {
  const [subjectSearch, setSubjectSearch] = useState("");
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [subjectsData, setSubjectsData] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. FETCH DATA FROM BACKEND ON LOAD
  useEffect(() => {
    const getSubjects = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/subjects");
        setSubjectsData(response.data);
      } catch (err) {
        console.error("Error loading subjects:", err);
      } finally {
        setLoading(false);
      }
    };
    getSubjects();
  }, []);

  // 2. SEARCH FILTER LOGIC
  const filteredSubjects = subjectsData.filter(subject =>
    subject.name.toLowerCase().includes(subjectSearch.toLowerCase()) ||
    (subject.description && subject.description.toLowerCase().includes(subjectSearch.toLowerCase()))
  );

  // 3. HELPER FUNCTIONS FOR UI
  const getCategoryColor = (category) => {
    switch(category) {
      case 'scholarship': return '#FFD700'; // Gold
      default: return '#64ffda'; // Teal
    }
  };

  const getCategoryIcon = (category) => {
    return category === 'scholarship' ? '🏆' : '📚';
  };

  const getCategoryLabel = (category) => {
    return category === 'scholarship' ? 'Weekend Scholarship Program' : 'Academic Subject';
  };

  return (
    <div style={styles.container}>
      <style>{cssStyles}</style>

      {!selectedSubject ? (
        <>
          <div style={styles.header}>
            <h1 style={styles.title}>📚 Subjects & Timetables</h1>
            <p style={styles.subtitle}>Explore academic subjects and weekend scholarship programs</p>
          </div>

          <div style={styles.searchContainer}>
            <div style={styles.searchGroup}>
              <div style={{ position: 'relative' }}>
                <span style={styles.searchIcon}>🔍</span>
                <input
                  type="text"
                  placeholder="Search subjects by name or description..."
                  value={subjectSearch}
                  onChange={(e) => setSubjectSearch(e.target.value)}
                  style={styles.searchInput}
                  className="search-input"
                />
              </div>
            </div>
          </div>

          {loading ? (
            <div style={{textAlign: 'center', color: '#64ffda', marginTop: '50px'}}>Loading Subjects...</div>
          ) : (
            <>
              {filteredSubjects.length > 0 && (
                <div style={styles.resultsCount}>
                  📊 Found {filteredSubjects.length} subject{filteredSubjects.length !== 1 ? 's' : ''}
                </div>
              )}

              {filteredSubjects.length === 0 ? (
                <div style={styles.noResults} className="fade-up">
                  <h3>🔍 No subjects found</h3>
                  <p>Try searching with different keywords</p>
                </div>
              ) : (
                <div style={styles.subjectsGrid}>
                  {filteredSubjects.map((subject) => (
                    <div
                      key={subject.id}
                      style={styles.subjectBox}
                      className="subject-box fade-up"
                      onClick={() => setSelectedSubject(subject)}
                    >
                      <div 
                        style={{
                          ...styles.categoryBadge,
                          backgroundColor: getCategoryColor(subject.category),
                          color: subject.category === 'scholarship' ? '#0a192f' : '#ffffff'
                        }}
                        className="category-badge"
                      >
                        {getCategoryIcon(subject.category)} {getCategoryLabel(subject.category)}
                      </div>
                      
                      <h2 style={styles.subjectTitle}>{subject.name}</h2>
                      
                      <div style={styles.gradeTags}>
                        {/* Grades from DB is an array */}
                        {subject.grades && subject.grades.map((grade, index) => (
                          <span key={index} style={styles.gradeTag}>{grade}</span>
                        ))}
                      </div>
                      
                      <p style={styles.subjectDescription}>{subject.description}</p>
                      
                      <p style={styles.teacherText}>
                        👨‍🏫 <strong>Teacher:</strong> {subject.teacher}
                      </p>
                      
                      <div style={styles.clickHint}>
                        👆 Click to view timetable <span style={{ fontSize: '1.2rem' }}>→</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </>
      ) : (
        /* TIMETABLE VIEW */
        <div className="fade-up">
          <button style={styles.backButton} onClick={() => setSelectedSubject(null)} className="back-button">
            ← Back to Subjects
          </button>

          <div style={styles.timetableContainer}>
            <div style={styles.timetableHeader}>
              <h2 style={styles.timetableTitle}>
                {getCategoryIcon(selectedSubject.category)} {selectedSubject.name} - Weekly Schedule
              </h2>
              <div style={{
                ...styles.categoryDisplay,
                backgroundColor: getCategoryColor(selectedSubject.category),
                color: selectedSubject.category === 'scholarship' ? '#0a192f' : '#ffffff'
              }}>
                {getCategoryLabel(selectedSubject.category)}
              </div>
            </div>
            
            <div style={styles.teacherInfo}>
              <div style={styles.teacherName}>
                👨‍🏫 <strong>Teacher:</strong> {selectedSubject.teacher}
              </div>
              <div style={{ marginTop: '0.5rem' }}>
                📚 <strong>Grades:</strong> {selectedSubject.grades ? selectedSubject.grades.join(', ') : 'N/A'}
              </div>
            </div>

            <div style={{ margin: '2rem 0' }}>
              <h3 style={{ color: getCategoryColor(selectedSubject.category), marginBottom: '1.5rem', textAlign: 'center' }}>
                ⏰ Class Schedule
              </h3>
              <div style={styles.timetableGrid}>
                {/* timetable from DB is a JSON object */}
                {selectedSubject.timetable && Object.entries(selectedSubject.timetable).map(([grade, time]) => (
                  <div key={grade} style={styles.timetableCard} className="timetable-card">
                    <div style={styles.day}>📍 {grade}</div>
                    <div style={styles.time}>🕐 {time}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={styles.scheduleNote}>
              ⚠️ Note: Please arrive 10 minutes before class. Bring required materials.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- STYLES (Keep exactly as your UI design) ---
const cssStyles = `
  @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  .fade-up { animation: fadeIn 0.6s ease forwards; opacity: 0; }
  .subject-box { transition: all 0.3s ease !important; cursor: pointer; }
  .subject-box:hover { transform: translateY(-10px) !important; box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4) !important; border-color: #64ffda !important; }
  .timetable-card { transition: all 0.3s ease !important; }
  .timetable-card:hover { transform: translateY(-5px) !important; border-color: #64ffda !important; }
  .search-input:focus { border-color: #64ffda !important; box-shadow: 0 0 0 3px rgba(100, 255, 218, 0.2) !important; }
`;

const styles = {
  container: { padding: '2rem 1rem', maxWidth: '1200px', margin: '0 auto', minHeight: '100vh', color: '#ffffff' },
  header: { textAlign: 'center', marginBottom: '2rem' },
  title: { color: '#64ffda', fontSize: '2.2rem', fontWeight: '700' },
  subtitle: { color: '#8892b0', fontSize: '1rem', marginBottom: '2rem' },
  searchContainer: { marginBottom: '1.5rem', textAlign: 'center' },
  searchGroup: { position: 'relative', display: 'inline-block', width: '100%', maxWidth: '500px' },
  searchIcon: { position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#64ffda' },
  searchInput: { padding: '12px 15px 12px 45px', width: '100%', borderRadius: '10px', border: '2px solid #233554', fontSize: '16px', backgroundColor: '#0a192f', color: '#ccd6f6', outline: 'none' },
  subjectsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' },
  subjectBox: { background: '#112240', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(100, 255, 218, 0.1)', position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' },
  categoryBadge: { position: 'absolute', top: '15px', right: '15px', padding: '4px 10px', borderRadius: '12px', fontSize: '0.7rem', fontWeight: '600' },
  subjectTitle: { fontSize: '1.4rem', color: '#ffffff', marginBottom: '10px', paddingRight: '40px' },
  gradeTags: { display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' },
  gradeTag: { backgroundColor: 'rgba(100, 255, 218, 0.1)', color: '#64ffda', padding: '0.2rem 0.6rem', borderRadius: '8px', fontSize: '0.75rem', border: '1px solid rgba(100, 255, 218, 0.2)' },
  subjectDescription: { color: '#8892b0', fontSize: '0.9rem', lineHeight: '1.5', marginBottom: '1rem', flexGrow: 1 },
  teacherText: { fontSize: '0.85rem', color: '#ccd6f6' },
  clickHint: { marginTop: '1rem', color: '#64ffda', fontSize: '0.8rem', textAlign: 'center', borderTop: '1px solid rgba(100, 255, 218, 0.1)', paddingTop: '10px' },
  backButton: { padding: '10px 20px', backgroundColor: 'rgba(100, 255, 218, 0.1)', color: '#64ffda', border: '1px solid #64ffda', borderRadius: '8px', cursor: 'pointer', marginBottom: '20px' },
  timetableContainer: { background: '#112240', padding: '2rem', borderRadius: '15px', border: '1px solid rgba(100, 255, 218, 0.1)' },
  timetableHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' },
  timetableTitle: { color: '#ffffff', margin: 0 },
  categoryDisplay: { padding: '5px 15px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold' },
  teacherInfo: { background: 'rgba(100, 255, 218, 0.05)', padding: '15px', borderRadius: '10px', textAlign: 'center', border: '1px solid rgba(100, 255, 218, 0.1)' },
  timetableGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' },
  timetableCard: { background: '#0a192f', padding: '15px', borderRadius: '10px', textAlign: 'center', border: '1px solid rgba(100, 255, 218, 0.1)' },
  day: { color: '#64ffda', fontWeight: 'bold', marginBottom: '5px' },
  time: { color: '#ffffff', fontSize: '0.9rem' },
  resultsCount: { color: '#64ffda', textAlign: 'center', marginBottom: '15px', fontSize: '0.9rem' },
  noResults: { textAlign: 'center', padding: '40px', background: '#112240', borderRadius: '12px' },
  scheduleNote: { textAlign: 'center', color: '#8892b0', fontSize: '0.8rem', marginTop: '20px', opacity: 0.7 }
};