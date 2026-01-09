import React, { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom"; // Import useNavigate

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Public Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Teachers from "./pages/Teachers";
import Subjects from "./pages/Subjects";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";

// Admin Components - CORRECTED PATHS
import AdminLogin from "./pages/AdminLogin";         // Path: src/pages/AdminLogin.jsx
import AdminDashboard from "./pages/AdminDashboard";  // CORRECTED PATH: src/pages/AdminDashboard.jsx


export default function App() {
  const [dark, setDark] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Authentication state
  const navigate = useNavigate();

  // --- Dark Mode Logic ---
  useEffect(() => {
    document.body.classList.toggle("dark-mode", dark);
  }, [dark]);

  function toggleDarkMode() {
    setDark((d) => !d);
  }

  // --- Auth Handlers ---
  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    // After successful login, redirect to the dashboard route
    navigate("/admin/dashboard");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    // After logout, redirect back to the home page or login page
    navigate("/"); 
  };


  return (
    <>
      <button className="toggle-btn" onClick={toggleDarkMode}>
        {dark ? "☀️ Light" : "🌙 Dark Mode"}
      </button>

      <header>VIDASWIN EDUCATIONAL INSTITUTE</header>

      {/* Pass auth status and logout handler to Navbar */}
      <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} /> 

      <main>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/subjects" element={<Subjects />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />

          {/* Admin Routes - Conditional Rendering */}
          
          {/* Path for the Login Form */}
          <Route 
            path="/adminlogin" 
            element={
              // If already logged in, redirect them immediately to the dashboard, otherwise show the login form
              isLoggedIn ? 
                <AdminDashboard onLogout={handleLogout} /> 
              : 
                <AdminLogin onLoginSuccess={handleLoginSuccess} /> 
            } 
          />
          
          {/* Path for the Dashboard Area */}
          <Route 
            path="/admin/dashboard" 
            element={
              // Only logged in users can see the dashboard. If not logged in, force them back to the login page.
              isLoggedIn ? 
                <AdminDashboard onLogout={handleLogout} />
              : 
                <AdminLogin onLoginSuccess={handleLoginSuccess} /> 
            } 
          />

        </Routes>
      </main>

      <Footer />
    </>
  );
}