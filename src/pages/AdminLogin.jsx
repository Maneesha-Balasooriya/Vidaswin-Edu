import React, { useState } from "react";

// AdminLogin component now accepts a prop: onLoginSuccess
export default function AdminLogin({ onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Correct hardcoded credentials for demo purposes
  const CORRECT_USERNAME = "mashi";
  const CORRECT_PASSWORD = "mashi123";

  const isFormValid = username.length > 0 && pass.length > 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLoading) return; // Prevent multiple submissions

    setMsg("");
    setIsLoading(true);

    // Simulate API call delay (500ms)
    setTimeout(() => {
      if (username === CORRECT_USERNAME && pass === CORRECT_PASSWORD) {
        setMsg("✅ Login successful! Redirecting...");
        
        // --- CORE BACKEND/REDIRECT SIMULATION ---
        setTimeout(() => {
          if (onLoginSuccess) {
            onLoginSuccess(); // Call the function passed from the parent (App.jsx)
          }
        }, 300); // Short delay before transitioning to dashboard

      } else {
        setMsg("❌ Invalid username or password. Please try again.");
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <>
      {/* INTERNAL CSS (omitted for brevity, assume the original styles are here) */}
      <style>{`
        /* ... Your original CSS goes here (including body, .login-container, .login-box, .login-btn, .feedback-msg, etc.) ... */
        body {
          margin: 0;
          font-family: 'Inter', sans-serif;
          background: linear-gradient(135deg, #0b2559 0%, #081846 100%);
          color: #333;
        }
        .login-container {
          display: flex; justify-content: center; align-items: center; height: 100vh; width: 100vw; animation: fadeIn 1.2s ease-in-out;
        }
        .login-box {
          background: #ffffff; padding: 40px; width: 380px; border-radius: 15px; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.05); text-align: center; transition: transform 0.3s ease-in-out; animation: slideUp 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94); 
        }
        .login-box:hover { transform: translateY(-5px); }
        .login-box h2 { margin-bottom: 25px; font-size: 28px; color: #0b2559; font-weight: 700; }
        .login-box input { width: calc(100% - 24px); padding: 14px 12px; margin: 12px 0; border: 1px solid #e0e6f0; border-radius: 8px; transition: border-color 0.3s, box-shadow 0.3s; font-size: 16px; }
        .login-box input:focus { border-color: #5b6cff; outline: none; box-shadow: 0 0 0 3px rgba(91, 108, 255, 0.2); }
        .login-btn { width: 100%; padding: 14px; margin-top: 20px; background: #5b6cff; color: white; border: none; border-radius: 8px; font-size: 17px; font-weight: 600; cursor: pointer; transition: background 0.3s, transform 0.3s, opacity 0.3s; }
        .login-btn:hover:not(:disabled) { background: #3d49cc; transform: translateY(-2px); }
        .login-btn:active:not(:disabled) { transform: translateY(0); }
        .login-btn:disabled { background: #a9b5ff; cursor: not-allowed; opacity: 0.7; }
        .feedback-msg { margin-top: 20px; padding: 10px; border-radius: 8px; font-size: 15px; font-weight: 600; color: #0b2559; background: #f0f4ff; border: 1px solid #ccd4ff; transition: all 0.3s ease; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(60px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
      `}</style>

      <div className="login-container">
        <div className="login-box">
          <h2>🔐 Welcome, Admin</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text" 
              placeholder="👤 Admin Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              disabled={isLoading}
            />

            <input
              type="password"
              placeholder="🔑 Admin Password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              required
              disabled={isLoading}
            />

            <button
              className="login-btn"
              type="submit"
              disabled={!isFormValid || isLoading} // Disable while invalid OR loading
            >
              {isLoading ? '⏳ Logging in...' : '🚀 Log In'}
            </button>
          </form>

          {msg && (
            <p className="feedback-msg">{msg}</p>
          )}
        </div>
      </div>
    </>
  );
}