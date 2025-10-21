"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "../../../public/assets/logo.png";

export default function Navbar() {
  const [showDropdown, setShowDropdown] = useState(false);

  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#4fc3f7", 
    padding: "15px 50px",
    color: "white",
    fontFamily: "Arial, sans-serif",
    borderRadius:"15px",
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    margin: "0 16px",
    fontSize: "20px",
  };

  const dropdownStyle = {
    position: "absolute",
    backgroundColor: "#ffffff",
    color: "#333",
    borderRadius: "8px",
    padding: "10px",
    minWidth: "150px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
  };

  const dropdownLinkStyle = {
    display: "block",
    padding: "6px 12px",
    textDecoration: "none",
    color: "#333",
    borderRadius: "5px",
  };

  return (
    <nav style={navStyle}>
      <div style={{ display: "flex", alignItems: "center" }}>
        <Image src={logo} alt="Logo" width={40} height={40} />
        <h2 style={{ color: "white", marginLeft: "10px" }}>TravelPlanner</h2>
      </div>

      <div style={{ display: "flex", alignItems: "center" }}>
        <Link href="/" style={linkStyle}>Home</Link>
        <Link href="/about" style={linkStyle}>About</Link>
        <div
          style={{ position: "relative", margin: "0 10px" }}
          onMouseEnter={() => setShowDropdown(true)}
          onMouseLeave={() => setShowDropdown(false)}
        >
          <span style={{ ...linkStyle, cursor: "pointer" }}>Services ▾</span>
          {showDropdown && (
            <div style={dropdownStyle}>
              <Link href="/services/foreign" style={dropdownLinkStyle}>Foreign Packages</Link>
              <Link href="/services/tripplanner" style={dropdownLinkStyle}>Trip Planner</Link>
              <Link href="/services/travelguide" style={dropdownLinkStyle}>Travel Guide</Link>
            </div>
          )}
        </div>
        <Link href="/register" style={linkStyle}>Register</Link>
        <Link href="/gallery" style={linkStyle}>Gallery</Link>
        <Link href="/contact" style={linkStyle}>Contact</Link>
        <Link href="/profile" style={linkStyle}>Profile</Link>
      </div>
    </nav>
  );
}