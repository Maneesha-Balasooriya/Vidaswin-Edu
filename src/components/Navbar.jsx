import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="main-nav">
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/teachers">Teachers</NavLink>
      <NavLink to="/subjects">Subjects</NavLink>
      <NavLink to="/gallery">Gallery</NavLink>
      <NavLink to="/contact">Contact</NavLink>

      <NavLink className="admin-login-btn" to="/adminlogin">Admin Login</NavLink>
    </nav>
  );
}
