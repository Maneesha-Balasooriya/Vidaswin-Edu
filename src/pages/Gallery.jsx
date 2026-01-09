import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Gallery() {
  const [galleries, setGalleries] = useState([]);
  const [selectedGalleryId, setSelectedGalleryId] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Fetch data from Backend
  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/galleries");
        setGalleries(res.data);
      } catch (err) {
        console.error("Error fetching gallery data:", err);
      }
    };
    loadData();
  }, []);

  const activeGallery = galleries.find(g => g.id === selectedGalleryId);
  const currentImage = activeGallery?.images[currentImageIndex];

  // Auto-slideshow Logic
  useEffect(() => {
    if (!selectedGalleryId || !isPlaying || !activeGallery?.images.length) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => 
        prev === activeGallery.images.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [selectedGalleryId, isPlaying, activeGallery]);

  const handleNext = () => {
    setCurrentImageIndex((prev) => 
      prev === activeGallery.images.length - 1 ? 0 : prev + 1
    );
  };

  const handlePrev = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? activeGallery.images.length - 1 : prev - 1
    );
  };

  return (
    <div style={styles.container}>
      <style>{cssStyles}</style>

      {/* Header Section */}
      <div style={styles.header}>
        <div style={styles.headerTopSection}>
          <div style={styles.headerPhotoContainer}>
            <div style={styles.photoFrame}>
              <img src="/src/assets/logo.png" alt="Logo" style={styles.headerPhoto} />
            </div>
          </div>
          <div style={styles.headerInfoContainer}>
            <div style={styles.schoolHeader}>
              <h1 style={styles.schoolTitle}>VIDASWIN</h1>
              <h2 style={styles.schoolSubtitle}>Educational Institute</h2>
              <p style={styles.schoolTagline}>Quality Education for Future Leaders</p>
            </div>
            <div style={styles.galleryHeader}>
              <h2 style={styles.galleryTitle}>📸 Institution Gallery</h2>
              <p style={styles.gallerySubtitle}>Explore our events and annual trips through photos</p>
            </div>
          </div>
        </div>
      </div>

      {!selectedGalleryId ? (
        /* CATEGORY SELECTION VIEW */
        <div style={styles.categorySection}>
          <h3 style={styles.sectionTitle}>Select a Gallery to View</h3>
          <div style={styles.categoryGrid}>
            {galleries.map(g => (
              <div 
                key={g.id} 
                style={styles.categoryCard} 
                className="category-card"
                onClick={() => { setSelectedGalleryId(g.id); setCurrentImageIndex(0); setIsPlaying(true); }}
              >
                <div style={styles.categoryIcon}>{g.icon || '📸'}</div>
                <h4 style={styles.categoryCardTitle}>{g.title}</h4>
                <p style={styles.categoryCardDescription}>{g.description}</p>
                <div style={styles.categoryStats}>
                  <span style={styles.categoryStat}>📅 {g.event_date}</span>
                  <span style={styles.categoryStat}>📸 {g.images?.length || 0} Photos</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* SLIDESHOW VIEW */
        <div style={styles.slideshowSection}>
          <div style={styles.slideshowHeader}>
            <h3 style={styles.slideshowTitle}>{activeGallery.title}</h3>
            <div style={styles.slideshowMeta}>
              <span style={styles.slideshowDate}>📅 {activeGallery.event_date}</span>
              <span style={styles.slideshowCount}>
                📸 Photo {currentImageIndex + 1} of {activeGallery.images.length}
              </span>
            </div>
          </div>

          <div style={styles.slideshowContainer}>
            {currentImage && (
              <div style={styles.imageContainer}>
                <img src={currentImage.img_url} alt={currentImage.title} style={styles.slideshowImage} />
                <div style={styles.imageOverlay}></div>
                <div style={styles.imageInfo}>
                  <h4 style={styles.imageTitle}>{currentImage.title}</h4>
                  <p style={styles.imageDescription}>{currentImage.description}</p>
                </div>
              </div>
            )}

            {/* Navigation & Thumbnails */}
            <div style={styles.navigationContainer}>
              <button style={styles.navButton} onClick={handlePrev} className="nav-button">←</button>
              
              <div style={styles.thumbnailsContainer}>
                {activeGallery.images.map((img, idx) => (
                  <div 
                    key={img.id} 
                    style={{...styles.thumbnail, ...(idx === currentImageIndex ? styles.activeThumbnail : {})}}
                    onClick={() => setCurrentImageIndex(idx)}
                    className="thumbnail"
                  >
                    <img src={img.img_url} style={styles.thumbnailImage} alt="thumb" />
                  </div>
                ))}
              </div>

              <button style={styles.navButton} onClick={handleNext} className="nav-button">→</button>
            </div>

            {/* Playback Controls */}
            <div style={styles.playbackControls}>
              <button style={styles.playButton} onClick={() => setIsPlaying(!isPlaying)} className="play-button">
                {isPlaying ? '⏸️ Pause' : '▶️ Play'}
              </button>
              <div style={styles.progressContainer}>
                <div style={{...styles.progressBar, width: `${((currentImageIndex + 1) / activeGallery.images.length) * 100}%`}}></div>
              </div>
            </div>
          </div>

          <button style={styles.backButton} onClick={() => setSelectedGalleryId(null)} className="back-button">
            ← Back to Categories
          </button>
        </div>
      )}
    </div>
  );
}

// 

const cssStyles = `
  @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  .category-card { transition: all 0.3s ease; }
  .category-card:hover { transform: translateY(-10px); box-shadow: 0 20px 40px rgba(0,0,0,0.4); border-color: #64ffda; }
  .nav-button:hover, .play-button:hover, .back-button:hover { background-color: rgba(100, 255, 218, 0.2); transform: scale(1.05); }
  .thumbnail { transition: 0.3s; }
  .thumbnail:hover { transform: scale(1.1); }
`;

const styles = {
  container: { padding: '2rem 1rem', maxWidth: '1200px', margin: '0 auto', minHeight: '100vh', background: '#0a192f', color: '#ffffff' },
  header: { marginBottom: '3rem', padding: '2rem', background: '#112240', borderRadius: '20px', border: '1px solid rgba(100, 255, 218, 0.1)' },
  headerTopSection: { display: 'flex', gap: '2.5rem', flexWrap: 'wrap' },
  headerPhotoContainer: { flex: '1', maxWidth: '300px' },
  photoFrame: { height: '250px', borderRadius: '15px', overflow: 'hidden', border: '3px solid rgba(100, 255, 218, 0.3)' },
  headerPhoto: { width: '100%', height: '100%', objectFit: 'cover' },
  headerInfoContainer: { flex: '1.5' },
  schoolTitle: { fontSize: '3rem', color: '#64ffda', margin: '0' },
  schoolSubtitle: { fontSize: '1.5rem', margin: '5px 0' },
  schoolTagline: { color: '#8892b0', fontStyle: 'italic' },
  galleryTitle: { fontSize: '2rem', marginTop: '20px' },
  gallerySubtitle: { color: '#8892b0' },
  categorySection: { animation: 'fadeIn 0.6s ease' },
  sectionTitle: { textAlign: 'center', color: '#64ffda', fontSize: '1.8rem', marginBottom: '30px' },
  categoryGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' },
  categoryCard: { background: '#172a45', padding: '2rem', borderRadius: '20px', cursor: 'pointer', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' },
  categoryIcon: { fontSize: '3.5rem', marginBottom: '15px' },
  categoryCardTitle: { fontSize: '1.4rem', margin: '10px 0' },
  categoryCardDescription: { color: '#8892b0', fontSize: '0.95rem', marginBottom: '15px' },
  categoryStats: { display: 'flex', flexDirection: 'column', gap: '5px', color: '#64ffda', fontSize: '0.9rem' },
  slideshowSection: { animation: 'fadeIn 0.5s ease' },
  slideshowHeader: { textAlign: 'center', marginBottom: '20px' },
  slideshowTitle: { fontSize: '2rem' },
  slideshowMeta: { display: 'flex', justifyContent: 'center', gap: '20px', color: '#8892b0' },
  slideshowContainer: { background: '#112240', padding: '20px', borderRadius: '20px' },
  imageContainer: { position: 'relative', height: '500px', borderRadius: '15px', overflow: 'hidden', marginBottom: '20px' },
  slideshowImage: { width: '100%', height: '100%', objectFit: 'cover' },
  imageOverlay: { position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,25,47,0.9), transparent)' },
  imageInfo: { position: 'absolute', bottom: '20px', left: '20px', right: '20px' },
  imageTitle: { fontSize: '1.5rem', margin: '0 0 5px 0' },
  imageDescription: { color: '#ccd6f6', fontSize: '1rem' },
  navigationContainer: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' },
  navButton: { width: '45px', height: '45px', borderRadius: '50%', background: 'rgba(100,255,218,0.1)', color: '#64ffda', border: '1px solid #64ffda', cursor: 'pointer', fontSize: '1.2rem' },
  thumbnailsContainer: { display: 'flex', gap: '10px', overflowX: 'auto', padding: '5px' },
  thumbnail: { width: '60px', height: '60px', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer', opacity: 0.6, border: '2px solid transparent' },
  activeThumbnail: { opacity: 1, borderColor: '#64ffda' },
  thumbnailImage: { width: '100%', height: '100%', objectFit: 'cover' },
  playbackControls: { display: 'flex', alignItems: 'center', gap: '15px' },
  playButton: { padding: '10px 20px', borderRadius: '20px', background: 'rgba(100,255,218,0.1)', color: '#64ffda', border: '1px solid #64ffda', cursor: 'pointer' },
  progressContainer: { flex: 1, height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px' },
  progressBar: { height: '100%', background: '#64ffda', transition: 'width 0.3s' },
  backButton: { display: 'block', margin: '30px auto 0', padding: '12px 25px', borderRadius: '25px', background: 'rgba(100,255,218,0.1)', color: '#64ffda', border: '1px solid #64ffda', cursor: 'pointer' }
};