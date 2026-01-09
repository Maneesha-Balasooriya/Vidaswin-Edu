import React, { useEffect, useState } from "react";
import TeacherSlider from "../widgets/TeacherSlider";

export default function Home() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section style={styles.hero}>
        {/* Animated Background Elements */}
        <div className="hero-background">
          {/* Large Floating Elements */}
          <div className="bg-element book-large floating-1">
            <span className="emoji">📚</span>
          </div>
          <div className="bg-element pen-large floating-2">
            <span className="emoji">✏️</span>
          </div>
          <div className="bg-element board-large floating-3">
            <span className="emoji">📋</span>
          </div>
          <div className="bg-element globe-large floating-4">
            <span className="emoji">🌍</span>
          </div>
          <div className="bg-element cap-large floating-5">
            <span className="emoji">🎓</span>
          </div>
          <div className="bg-element light-large floating-6">
            <span className="emoji">💡</span>
          </div>
          <div className="bg-element calc-large floating-7">
            <span className="emoji">🧮</span>
          </div>
          <div className="bg-element star-large floating-8">
            <span className="emoji">⭐</span>
          </div>

          {/* Medium Elements */}
          <div className="bg-element book-medium floating-9">
            <span className="emoji">📘</span>
          </div>
          <div className="bg-element pen-medium floating-10">
            <span className="emoji">🖊️</span>
          </div>
          <div className="bg-element board-medium floating-11">
            <span className="emoji">📝</span>
          </div>
          <div className="bg-element paper-medium floating-12">
            <span className="emoji">📄</span>
          </div>
          <div className="bg-element ruler-medium floating-13">
            <span className="emoji">📏</span>
          </div>
          <div className="bg-element test-medium floating-14">
            <span className="emoji">📝</span>
          </div>

          {/* Small Elements */}
          <div className="bg-element pencil-small floating-15">
            <span className="emoji">✏️</span>
          </div>
          <div className="bg-element note-small floating-16">
            <span className="emoji">📓</span>
          </div>
          <div className="bg-element atom-small floating-17">
            <span className="emoji">⚛️</span>
          </div>
          <div className="bg-element math-small floating-18">
            <span className="emoji">π</span>
          </div>
          <div className="bg-element chem-small floating-19">
            <span className="emoji">⚗️</span>
          </div>
          <div className="bg-element bio-small floating-20">
            <span className="emoji">🧬</span>
          </div>

          {/* Animated Particles */}
          <div className="particles-container">
            {[...Array(50)].map((_, i) => (
              <div key={i} className={`particle particle-${i % 7}`}></div>
            ))}
          </div>

          {/* Animated Glow Effects */}
          <div className="glow-effect glow-1"></div>
          <div className="glow-effect glow-2"></div>
          <div className="glow-effect glow-3"></div>
        </div>

        <div style={styles.heroBox}>
          <h1 style={styles.heroTitle} className="hero-title-animate">
            Welcome to Vidaswin Institute
          </h1>
          <p style={styles.heroSubtitle} className="hero-subtitle-animate">
            Leading GCE O/L Education With Excellence
          </p>
          <a
            style={styles.btn}
            href="/about"
            className="btn-pulse"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* Teacher Section */}
      <section style={styles.teacherSection}>
        {/* Teacher Section Background */}
        <div className="teacher-background">
          {/* Floating Elements for Teacher Section */}
          <div className="teacher-element teacher-1">
            <span className="emoji">👨‍🏫</span>
          </div>
          <div className="teacher-element teacher-2">
            <span className="emoji">👩‍🏫</span>
          </div>
          <div className="teacher-element teacher-3">
            <span className="emoji">📊</span>
          </div>
          <div className="teacher-element teacher-4">
            <span className="emoji">🏆</span>
          </div>
          <div className="teacher-element teacher-5">
            <span className="emoji">⭐</span>
          </div>
          <div className="teacher-element teacher-6">
            <span className="emoji">🎯</span>
          </div>
          <div className="teacher-element teacher-7">
            <span className="emoji">📈</span>
          </div>
          <div className="teacher-element teacher-8">
            <span className="emoji">💯</span>
          </div>
          <div className="teacher-element teacher-9">
            <span className="emoji">🏅</span>
          </div>
          <div className="teacher-element teacher-10">
            <span className="emoji">📚</span>
          </div>

          {/* Moving Lines */}
          <div className="moving-line line-1"></div>
          <div className="moving-line line-2"></div>
          <div className="moving-line line-3"></div>
          <div className="moving-line line-4"></div>
          <div className="moving-line line-5"></div>
        </div>

        <div style={styles.teacherRow}>
          {/* LEFT TEXT */}
          <div style={styles.teacherText}>
            <h4 style={styles.teacherSubheading} className="teacher-sub-animate">
              OUR TEACHERS
            </h4>
            <h1 style={styles.teacherTitle} className="teacher-title-animate">
              Our teachers are <br /> very expert <br /> to{" "}
              <span style={styles.teachSpan} className="teach-glow">
                teach
              </span>
            </h1>
            <p style={styles.teacherDescription} className="teacher-desc-animate">
              We have a very good team of experienced teachers who are passionate about education.
            </p>
            <a
              style={styles.teacherBtn}
              href="/teachers"
              className="teacher-btn-pulse"
            >
              View Teachers
            </a>
          </div>

          {/* RIGHT SLIDER */}
          <div className="slider-container">
            <TeacherSlider />
          </div>
        </div>
      </section>

      {/* Global Styles */}
      <style jsx global>{`
        @keyframes floatLarge {
          0%, 100% { 
            transform: translate(0, 0) rotate(0deg) scale(1); 
          }
          25% { 
            transform: translate(-15px, -20px) rotate(5deg) scale(1.05); 
          }
          50% { 
            transform: translate(10px, -30px) rotate(-5deg) scale(1.03); 
          }
          75% { 
            transform: translate(-10px, -15px) rotate(3deg) scale(1.04); 
          }
        }

        @keyframes floatMedium {
          0%, 100% { 
            transform: translate(0, 0) rotate(0deg); 
          }
          33% { 
            transform: translate(-15px, -20px) rotate(8deg); 
          }
          66% { 
            transform: translate(12px, -15px) rotate(-8deg); 
          }
        }

        @keyframes floatSmall {
          0%, 100% { 
            transform: translate(0, 0) rotate(0deg); 
          }
          50% { 
            transform: translate(-10px, -15px) rotate(10deg); 
          }
        }

        @keyframes floatSlow {
          0%, 100% { 
            transform: translateY(0) rotate(0deg); 
          }
          50% { 
            transform: translateY(-25px) rotate(10deg); 
          }
        }

        @keyframes pulseGlow {
          0%, 100% { 
            opacity: 0.3; 
            transform: scale(1); 
          }
          50% { 
            opacity: 0.6; 
            transform: scale(1.1); 
          }
        }

        @keyframes particleFloat {
          0% {
            transform: translateY(100vh) translateX(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100px) translateX(50px) rotate(180deg);
            opacity: 0;
          }
        }

        @keyframes lineMove {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes titleGlow {
          0%, 100% { 
            text-shadow: 0 0 10px rgba(100, 255, 218, 0.3),
                         0 0 20px rgba(100, 255, 218, 0.2);
          }
          50% { 
            text-shadow: 0 0 15px rgba(100, 255, 218, 0.5),
                         0 0 30px rgba(100, 255, 218, 0.3),
                         0 0 45px rgba(100, 255, 218, 0.2);
          }
        }

        @keyframes btnPulse {
          0%, 100% { 
            box-shadow: 0 0 0 0 rgba(100, 255, 218, 0.4); 
          }
          70% { 
            box-shadow: 0 0 0 15px rgba(100, 255, 218, 0); 
          }
          100% { 
            box-shadow: 0 0 0 0 rgba(100, 255, 218, 0); 
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Hero Background Elements */
        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .bg-element {
          position: absolute;
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(5px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
          border: 1.5px solid rgba(100, 255, 218, 0.4);
          background: rgba(100, 255, 218, 0.1);
        }

        .bg-element .emoji {
          font-size: 30px;
          filter: drop-shadow(0 3px 10px rgba(100, 255, 218, 0.5));
          text-shadow: 0 0 10px rgba(100, 255, 218, 0.7);
        }

        /* Large Elements (60-70px) */
        .book-large, .pen-large, .board-large,
        .globe-large, .cap-large, .light-large,
        .calc-large, .star-large {
          width: 70px;
          height: 70px;
          animation: floatLarge 18s ease-in-out infinite;
        }

        .book-large { top: 10%; left: 8%; animation-delay: 0s; }
        .pen-large { top: 15%; right: 12%; animation-delay: -1.5s; }
        .board-large { bottom: 20%; left: 12%; animation-delay: -3s; }
        .globe-large { top: 60%; right: 8%; animation-delay: -4.5s; }
        .cap-large { bottom: 10%; right: 15%; animation-delay: -6s; }
        .light-large { top: 30%; left: 75%; animation-delay: -7.5s; }
        .calc-large { top: 75%; left: 5%; animation-delay: -9s; }
        .star-large { top: 85%; right: 5%; animation-delay: -10.5s; }

        /* Medium Elements (50-60px) */
        .book-medium, .pen-medium, .board-medium, 
        .paper-medium, .ruler-medium, .test-medium {
          width: 60px;
          height: 60px;
          animation: floatMedium 14s ease-in-out infinite;
        }

        .book-medium .emoji,
        .pen-medium .emoji,
        .board-medium .emoji,
        .paper-medium .emoji,
        .ruler-medium .emoji,
        .test-medium .emoji {
          font-size: 25px;
        }

        .book-medium { top: 70%; left: 80%; animation-delay: -1s; }
        .pen-medium { top: 80%; left: 15%; animation-delay: -2.5s; }
        .board-medium { top: 25%; left: 65%; animation-delay: -4s; }
        .paper-medium { top: 40%; left: 25%; animation-delay: -5.5s; }
        .ruler-medium { top: 55%; left: 85%; animation-delay: -7s; }
        .test-medium { top: 20%; left: 45%; animation-delay: -8.5s; }

        /* Small Elements (40-50px) */
        .pencil-small, .note-small, .atom-small,
        .math-small, .chem-small, .bio-small {
          width: 50px;
          height: 50px;
          animation: floatSmall 12s ease-in-out infinite;
        }

        .pencil-small .emoji,
        .note-small .emoji,
        .atom-small .emoji,
        .math-small .emoji,
        .chem-small .emoji,
        .bio-small .emoji {
          font-size: 20px;
        }

        .pencil-small { top: 65%; left: 40%; animation-delay: -0.5s; }
        .note-small { top: 35%; left: 90%; animation-delay: -2s; }
        .atom-small { top: 85%; left: 60%; animation-delay: -3.5s; }
        .math-small { top: 45%; left: 5%; animation-delay: -5s; }
        .chem-small { top: 15%; left: 30%; animation-delay: -6.5s; }
        .bio-small { top: 90%; left: 35%; animation-delay: -8s; }

        /* Floating Animations */
        .floating-1 { animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1); }
        .floating-2 { animation-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1); }
        .floating-3 { animation-timing-function: cubic-bezier(0.8, 0.2, 0.2, 1); }
        .floating-4 { animation-timing-function: cubic-bezier(0.6, 0.4, 0.9, 0.6); }
        .floating-5 { animation-timing-function: cubic-bezier(0.3, 0.7, 0.7, 0.3); }
        .floating-6 { animation-timing-function: cubic-bezier(0.5, 0.5, 0.7, 0.3); }

        /* Particles */
        .particles-container {
          position: absolute;
          width: 100%;
          height: 100%;
        }

        .particle {
          position: absolute;
          background: rgba(100, 255, 218, 0.8);
          border-radius: 50%;
          animation: particleFloat linear infinite;
          box-shadow: 0 0 10px rgba(100, 255, 218, 0.8);
        }

        .particle-0 { 
          width: 3px; height: 3px; 
          left: 5%; 
          animation-duration: 15s; 
          animation-delay: 0s; 
        }
        .particle-1 { 
          width: 2px; height: 2px; 
          left: 15%; 
          animation-duration: 18s; 
          animation-delay: -2s; 
        }
        .particle-2 { 
          width: 4px; height: 4px; 
          left: 25%; 
          animation-duration: 12s; 
          animation-delay: -1s; 
        }
        .particle-3 { 
          width: 3px; height: 3px; 
          left: 35%; 
          animation-duration: 20s; 
          animation-delay: -3s; 
        }
        .particle-4 { 
          width: 2px; height: 2px; 
          left: 45%; 
          animation-duration: 16s; 
          animation-delay: -4s; 
        }
        .particle-5 { 
          width: 3px; height: 3px; 
          left: 55%; 
          animation-duration: 14s; 
          animation-delay: -1.5s; 
        }
        .particle-6 { 
          width: 4px; height: 4px; 
          left: 65%; 
          animation-duration: 22s; 
          animation-delay: -2.5s; 
        }

        /* Glow Effects */
        .glow-effect {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle, 
            rgba(100, 255, 218, 0.3) 0%, 
            rgba(100, 255, 218, 0) 70%);
          animation: pulseGlow 8s ease-in-out infinite;
        }

        .glow-1 { 
          width: 200px; height: 200px; 
          top: -50px; left: -50px; 
          animation-delay: 0s; 
        }
        .glow-2 { 
          width: 150px; height: 150px; 
          bottom: -30px; right: -30px; 
          animation-delay: -2s; 
        }
        .glow-3 { 
          width: 250px; height: 250px; 
          top: 50%; left: 50%; 
          transform: translate(-50%, -50%);
          animation-delay: -4s; 
        }

        /* Hero Text Animations */
        .hero-title-animate {
          animation: slideInLeft 1s ease-out 0.3s both, titleGlow 3s ease-in-out infinite 1.3s;
        }

        .hero-subtitle-animate {
          animation: slideInRight 1s ease-out 0.6s both;
        }

        .btn-pulse {
          animation: fadeInUp 1s ease-out 0.9s both, btnPulse 2s infinite 2s;
        }

        /* Teacher Section Background */
        .teacher-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .teacher-element {
          position: absolute;
          width: 60px;
          height: 60px;
          background: rgba(100, 255, 218, 0.1);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1.5px solid rgba(100, 255, 218, 0.4);
          backdrop-filter: blur(5px);
          animation: floatSlow 10s ease-in-out infinite;
        }

        .teacher-element .emoji {
          font-size: 25px;
          filter: drop-shadow(0 3px 8px rgba(100, 255, 218, 0.5));
          text-shadow: 0 0 8px rgba(100, 255, 218, 0.7);
        }

        .teacher-1 { top: 20%; left: 8%; animation-delay: 0s; }
        .teacher-2 { top: 60%; right: 12%; animation-delay: -1.5s; }
        .teacher-3 { top: 40%; left: 85%; animation-delay: -3s; }
        .teacher-4 { bottom: 25%; left: 15%; animation-delay: -4.5s; }
        .teacher-5 { top: 75%; right: 25%; animation-delay: -6s; }
        .teacher-6 { top: 30%; left: 70%; animation-delay: -7.5s; }
        .teacher-7 { top: 80%; left: 40%; animation-delay: -9s; }
        .teacher-8 { top: 15%; right: 30%; animation-delay: -10.5s; }
        .teacher-9 { top: 65%; left: 25%; animation-delay: -12s; }
        .teacher-10 { top: 45%; right: 5%; animation-delay: -13.5s; }

        /* Moving Lines */
        .moving-line {
          position: absolute;
          height: 1px;
          background: linear-gradient(90deg, 
            transparent, 
            rgba(100, 255, 218, 0.4), 
            transparent);
          animation: lineMove 15s linear infinite;
        }

        .line-1 { 
          top: 25%; 
          width: 150px; 
          animation-duration: 12s; 
          animation-delay: 0s; 
        }
        .line-2 { 
          top: 65%; 
          width: 200px; 
          animation-duration: 15s; 
          animation-delay: -3s; 
        }
        .line-3 { 
          top: 45%; 
          width: 120px; 
          animation-duration: 10s; 
          animation-delay: -2s; 
          animation-direction: reverse; 
        }
        .line-4 { 
          top: 80%; 
          width: 180px; 
          animation-duration: 18s; 
          animation-delay: -4s; 
        }
        .line-5 { 
          top: 35%; 
          width: 100px; 
          animation-duration: 8s; 
          animation-delay: -1s; 
          animation-direction: reverse; 
        }

        /* Teacher Text Animations */
        .teacher-sub-animate {
          animation: slideInLeft 1s ease-out both;
        }

        .teacher-title-animate {
          animation: slideInLeft 1s ease-out 0.3s both;
        }

        .teach-glow {
          animation: titleGlow 2s ease-in-out infinite 1s;
          display: inline-block;
          padding: 0 8px;
          border-radius: 5px;
        }

        .teacher-desc-animate {
          animation: slideInLeft 1s ease-out 0.6s both;
        }

        .teacher-btn-pulse {
          animation: slideInLeft 1s ease-out 0.9s both, btnPulse 2s infinite 2s;
        }

        /* Slider Container Animation */
        .slider-container {
          animation: slideInRight 1s ease-out 0.6s both;
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .bg-element, .teacher-element {
            transform: scale(0.9);
          }
          
          .book-large, .pen-large, .board-large,
          .globe-large, .cap-large, .light-large,
          .calc-large, .star-large {
            width: 60px;
            height: 60px;
          }
          
          .bg-element .emoji {
            font-size: 25px;
          }
          
          .teacher-element {
            width: 50px;
            height: 50px;
          }
          
          .teacher-element .emoji {
            font-size: 20px;
          }
          
          .glow-effect {
            transform: scale(0.8);
          }
        }

        @media (max-width: 768px) {
          .bg-element, .teacher-element {
            transform: scale(0.7);
          }
          
          .glow-effect {
            display: none;
          }
          
          .moving-line {
            display: none;
          }
          
          .particles-container {
            opacity: 0.5;
          }
        }

        @media (max-width: 480px) {
          .bg-element, .teacher-element {
            transform: scale(0.5);
          }
          
          .book-large, .pen-large, .board-large,
          .globe-large, .cap-large, .light-large,
          .calc-large, .star-large {
            display: none;
          }
          
          .bg-element:nth-child(n+9):nth-child(-n+14) {
            display: block;
          }
          
          .bg-element:nth-child(n+15) {
            display: none;
          }
        }

        /* Hover Effects */
        .bg-element:hover {
          transform: scale(1.1) !important;
          z-index: 10;
          background: rgba(100, 255, 218, 0.25);
          border-color: rgba(100, 255, 218, 0.8);
          box-shadow: 0 0 20px rgba(100, 255, 218, 0.6);
          transition: all 0.3s ease;
        }
        
        .bg-element:hover .emoji {
          filter: drop-shadow(0 0 15px rgba(100, 255, 218, 0.9));
        }
      `}</style>
    </>
  );
}

const styles = {
  // Hero Section Styles
  hero: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0a192f 0%, #172a45 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    padding: '0 1rem'
  },
  heroBox: {
    textAlign: 'center',
    maxWidth: '800px',
    padding: '2rem',
    zIndex: 2,
    position: 'relative',
  },
  heroTitle: {
    fontSize: '3.5rem',
    fontWeight: '900',
    color: 'rgba(100, 255, 218, 1)',
    marginBottom: '1.5rem',
    lineHeight: '1.2',
  },
  heroSubtitle: {
    fontSize: '1.5rem',
    color: 'rgba(100, 255, 218, 0.9)',
    marginBottom: '2.5rem',
    lineHeight: '1.6'
  },
  btn: {
    display: 'inline-block',
    padding: '1.2rem 3rem',
    background: 'rgba(100, 255, 218, 0.15)',
    color: 'rgba(100, 255, 218, 1)',
    border: '2px solid rgba(100, 255, 218, 0.4)',
    borderRadius: '12px',
    fontSize: '1.2rem',
    fontWeight: '700',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    backdropFilter: 'blur(20px)',
    letterSpacing: '1px'
  },

  // Teacher Section Styles
  teacherSection: {
    padding: '5rem 1rem',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
    minHeight: '80vh',
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden'
  },
  teacherRow: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '4rem',
    alignItems: 'center',
    position: 'relative',
    zIndex: 2
  },
  teacherText: {
    paddingRight: '2rem'
  },
  teacherSubheading: {
    fontSize: '1rem',
    color: 'rgba(100, 255, 218, 0.9)',
    fontWeight: '700',
    letterSpacing: '3px',
    marginBottom: '1.5rem',
    textTransform: 'uppercase'
  },
  teacherTitle: {
    fontSize: '3rem',
    fontWeight: '900',
    color: 'rgba(100, 255, 218, 1)',
    lineHeight: '1.2',
    marginBottom: '1.5rem',
  },
  teachSpan: {
    color: 'rgba(100, 255, 218, 1)',
    background: 'rgba(100, 255, 218, 0.1)',
    padding: '0 10px',
    borderRadius: '8px',
    display: 'inline-block',
    transform: 'skewX(-5deg)'
  },
  teacherDescription: {
    fontSize: '1.2rem',
    color: 'rgba(100, 255, 218, 0.9)',
    lineHeight: '1.8',
    marginBottom: '2.5rem',
    maxWidth: '500px'
  },
  teacherBtn: {
    display: 'inline-block',
    padding: '1.2rem 3rem',
    background: 'rgba(100, 255, 218, 0.15)',
    color: 'rgba(100, 255, 218, 1)',
    border: '2px solid rgba(100, 255, 218, 0.4)',
    borderRadius: '12px',
    fontSize: '1.2rem',
    fontWeight: '700',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    backdropFilter: 'blur(20px)',
    letterSpacing: '1px'
  }
};