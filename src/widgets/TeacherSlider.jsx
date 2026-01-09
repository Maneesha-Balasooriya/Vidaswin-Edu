import React, { useEffect, useRef } from "react";

const teachers = [
  { name: "Dileepa Balasooriya", subject: "Science", img: "/src/assets/dileepa.jpg" },
  { name: "Madhuwan Jayawardana", subject: "Mathematics", img: "/src/assets/maduwan.jpg" },
  { name: "Amali Wathsala", subject: "English", img: "/src/assets/amali.jpg" },
  { name: "Navindu Gunarathna", subject: "Sinhala", img: "/src/assets/navindu.jpg" },
    { name: "Leelamani Jayawardana", subject: "Grade 2-5 Schoolaship", img: "/src/assets/lilamani.jpg" },
];

const infiniteTeachers = [...teachers, ...teachers];

export default function TeacherSlider() {
  const trackRef = useRef(null);

  useEffect(() => {
    let translateX = 0;

    function animate() {
      if (trackRef.current) {
        translateX -= 0.3;
        trackRef.current.style.transform = `translateX(${translateX}px)`;

        if (Math.abs(translateX) >= trackRef.current.scrollWidth / 2) {
          translateX = 0;
        }
      }
      requestAnimationFrame(animate);
    }

    animate();
  }, []);

  return (
    <>
      <style>{`
        .slider-section {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
        }

        .slider-container {
          width: 100%;
          max-width: 700px;
          overflow: hidden;
        }

        .slider-track {
          display: flex;
          gap: 20px;
          white-space: nowrap;
        }

        .teacher-card {
          background: rgba(255,255,255,0.12);
          padding: 20px;
          border-radius: 16px;
          width: 220px;
          text-align: center;
          backdrop-filter: blur(6px);
          flex-shrink: 0;
        }

        .teacher-card img {
          width: 180px;
          height: 180px;
          border-radius: 100%;
          object-fit: cover;
          margin-bottom: 10px;
        }

        @media (max-width: 900px) {
          .teacher-row {
            flex-direction: column;
            text-align: center;
          }
          .slider-section {
            margin-top: 30px;
          }
        }
      `}</style>

      <div className="slider-section">
        <div className="slider-container">
          <div className="slider-track" ref={trackRef}>
            {infiniteTeachers.map((t, i) => (
              <div className="teacher-card" key={i}>
                <img src={t.img} alt={t.name} />
                <h3>{t.name}</h3>
                <p>{t.subject}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
