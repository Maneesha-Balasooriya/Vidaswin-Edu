import React, { useEffect } from "react";
import ownerPhoto from "../assets/owner.jpg";

const About = () => {
  useEffect(() => {
    const animatedElements = document.querySelectorAll(".animate");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("show");
        });
      },
      { threshold: 0.25 }
    );

    animatedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* INTERNAL CSS */}
      <style>{`
  body {
    background: linear-gradient(135deg, #0d1b3d, #1c3c80);
  }

  .about-header {
    background: #10275a;
    padding: 18px;
    text-align: center;
    font-size: 28px;
    color: rgba(100, 255, 218, 1);
    margin-bottom: 40px;
    font-weight: bold;
    letter-spacing: 2px;
    text-transform: uppercase;
    border-bottom: 3px solid rgba(100, 255, 218, 0.3);
  }

  /* Owner Section */
  .owner-section {
    max-width: 1150px;
    margin: auto;
    padding: 20px;
    display: flex;
    flex-direction: row-reverse;   /* 🔥 Moves image to RIGHT, text to LEFT */
    align-items: center;
    gap: 35px;
    flex-wrap: wrap;
    background: rgba(23, 42, 69, 0.8);
    border-radius: 20px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.3);
    border: 1px solid rgba(100, 255, 218, 0.2);
  }

  .owner-photo {
    width: 450px;
    border-radius: 16px;
    box-shadow: 0 6px 18px rgba(0,0,0,0.45);
    border: 2px solid rgba(100, 255, 218, 0.3);
  }

  .owner-info {
    flex: 1;
    color: #fff;
    text-align: justify;   /* 🔥 FULL TEXT JUSTIFY */
  }

  .owner-info h2 {
    color: rgba(100, 255, 218, 1);
    margin-bottom: 15px;
    font-size: 28px;
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 1px;
    text-align: left;   /* Keep title aligned properly */
    text-shadow: 0 2px 4px rgba(100, 255, 218, 0.2);
  }

  .owner-info p {
    font-size: 18px;
    line-height: 1.8;
    color: rgba(200, 220, 255, 0.9);
    text-align: justify;   /* 🔥 FULL JUSTIFY */
  }

  /* Box Section */
  .content-boxes {
    max-width: 1150px;
    margin: 50px auto;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 30px;
    padding: 10px 20px;
  }

  .box {
    background: rgba(23, 42, 69, 0.8);
    border-radius: 16px;
    padding: 30px;
    backdrop-filter: blur(6px);
    box-shadow: 0 6px 15px rgba(0,0,0,0.35);
    border-left: 6px solid rgba(100, 255, 218, 0.3);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    opacity: 0;
    text-align: justify;   /* 🔥 FULL JUSTIFY */
    border: 1px solid rgba(100, 255, 218, 0.1);
  }

  .box:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 25px rgba(100, 255, 218, 0.2);
    border-color: rgba(100, 255, 218, 0.4);
  }

  .box h2 {
    font-size: 26px;
    margin-bottom: 15px;
    color: rgba(100, 255, 218, 1);
    text-transform: uppercase;
    text-align: left;
    text-shadow: 0 2px 4px rgba(100, 255, 218, 0.2);
  }

  .box p,
  .box ul li {
    font-size: 18px;
    line-height: 1.6;
    color: rgba(200, 220, 255, 0.9);
    text-align: justify;
  }

  .box ul {
    padding-left: 25px;
  }

  .box ul li {
    position: relative;
    margin-bottom: 8px;
    color: rgba(200, 220, 255, 0.9);
  }

  .box ul li::before {
    content: "•";
    color: rgba(100, 255, 218, 0.8);
    position: absolute;
    left: -18px;
    font-size: 22px;
    text-shadow: 0 0 5px rgba(100, 255, 218, 0.3);
  }

  /* Animations */
  .animate {
    opacity: 0;
    transform: translateY(40px);
    transition: all 1.1s ease-out;
  }

  .animate.show {
    opacity: 1;
    transform: translateY(0);
  }

  /* Left-right animations updated correctly after reversing layout */
  .owner-photo.animate {
    transform: translateX(-60px);
  }
  .owner-photo.animate.show {
    transform: translateX(0);
  }

  .owner-info.animate {
    transform: translateX(60px);
  }
  .owner-info.animate.show {
    transform: translateX(0);
  }

  /* Stats Section */
  .stats-section {
    max-width: 1150px;
    margin: 40px auto;
    display: flex;
    justify-content: center;
    gap: 30px;
    flex-wrap: wrap;
    padding: 20px;
  }

  .stat-card {
    background: rgba(23, 42, 69, 0.8);
    border-radius: 16px;
    padding: 30px 20px;
    text-align: center;
    min-width: 180px;
    border: 1px solid rgba(100, 255, 218, 0.2);
    box-shadow: 0 6px 15px rgba(0,0,0,0.3);
    transition: all 0.3s ease;
  }

  .stat-card:hover {
    transform: translateY(-5px);
    border-color: rgba(100, 255, 218, 0.4);
    box-shadow: 0 12px 25px rgba(100, 255, 218, 0.2);
  }

  .stat-number {
    font-size: 36px;
    font-weight: bold;
    color: rgba(100, 255, 218, 1);
    margin-bottom: 10px;
    text-shadow: 0 2px 4px rgba(100, 255, 218, 0.3);
  }

  .stat-label {
    font-size: 16px;
    color: rgba(200, 220, 255, 0.9);
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  /* Mobile Fix */
  @media (max-width: 768px) {
    .owner-section {
      flex-direction: column; /* Stacks neatly on mobile */
      text-align: center;
    }
    .owner-photo {
      width: 100%;
    }
    .owner-info h2 {
      font-size: 24px;
      text-align: center;
    }
    .stats-section {
      flex-direction: column;
      align-items: center;
    }
    .stat-card {
      width: 100%;
      max-width: 300px;
    }
  }
`}</style>


      {/* Page Content */}
      <header className="about-header">ABOUT VIDASWIN</header>

      <section className="owner-section">
        <img src={ownerPhoto} alt="Owner" className="owner-photo animate" />

        <div className="owner-info animate">
          <h2>Director Of Vidaswin Educational Institute</h2>
          <p>
            Mr. Dileepa Balasooriya is the founder and visionary leader behind Vidaswin Educational Institute. 
            With over a decade of experience in guiding GCE O/L students toward academic success, 
            he has built a reputation for delivering structured, disciplined, and high-quality education.
            <br /><br />

            Through his dedication, leadership, and innovative teaching methods, 
            Mr. Balasooriya has transformed Vidaswin into a trusted institution that 
            empowers students to achieve outstanding results. 
            His commitment to student development goes beyond textbooks he focuses on building confidence,
            discipline, and strong study habits that prepare learners for future challenges.
            <br /><br />

            He strongly believes that every child has the potential to succeed when provided with the right guidance, 
            motivation, and learning environment. 
            Under his direction, Vidaswin Educational Institute continues to 
            grow as a leading center for excellence, 
            helping hundreds of students reach their academic goals each year.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <div className="stats-section">
        <div className="stat-card animate">
          <div className="stat-number">10+</div>
          <div className="stat-label">Years Experience</div>
        </div>
        <div className="stat-card animate">
          <div className="stat-number">200+</div>
          <div className="stat-label">Students Success</div>
        </div>
        
        <div className="stat-card animate">
          <div className="stat-number">100%</div>
          <div className="stat-label">Success Focus</div>
        </div>
      </div>

      <section className="content-boxes">
        <div className="box animate">
          <h2>Who We Are</h2>
          <p>
            Vidaswin Educational Institute specializes in preparing students for GCE O/L exams, 
            providing high-quality lessons, discipline, and modern learning strategies.
          </p>
        </div>

        <div className="box animate">
          <h2>Our Vision</h2>
          <p>
            To become the most trusted, respected, and successful educational hub 
            for O/L students in Sri Lanka.
          </p>
        </div>

        <div className="box animate">
          <h2>Our Values</h2>
          <ul>
            <li>Quality Education</li>
            <li>Discipline & Dedication</li>
            <li>Professional Teaching</li>
            <li>Student-Centered Learning</li>
          </ul>
        </div>
      </section>
    </>
  );
};

export default About;