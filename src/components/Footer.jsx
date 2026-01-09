import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section about">
          <h2>About Us</h2>
          <p>We provide high-quality education for GCE O/L students with modern learning methods.</p>
        </div>

        <div className="footer-section links">
          <h2>Quick Links</h2>
          <ul>
            <li><a href="/"><i className="fa-solid fa-angles-right"></i> Home</a></li>
            <li><a href="/teachers"><i className="fa-solid fa-angles-right"></i> Teachers</a></li>
            <li><a href="/subjects"><i className="fa-solid fa-angles-right"></i> Subjects</a></li>
            <li><a href="/contact"><i className="fa-solid fa-angles-right"></i> Contact</a></li>
          </ul>
        </div>

        <div className="footer-section contact">
          <h2>Contact Us</h2>
          <p><i className="fa-solid fa-envelope"></i> dileepabalasooriya2000@gmail.com </p>
          <p><i className="fa-solid fa-phone"></i> +94 76 389 7131</p>

          <div className="social-icons">
            <a href="#"><i className="fa-brands fa-facebook"></i></a>
            <a href="#"><i className="fa-brands fa-youtube"></i></a>
            <a href="#"><i className="fa-brands fa-twitter"></i></a>
            <a href="#"><i className="fa-brands fa-linkedin"></i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2025 Vidaswin Institute • Designed with ❤️ by Mashi
      </div>
    </footer>
  );
}
