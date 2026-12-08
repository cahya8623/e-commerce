import { useState } from "react";
import logo from "../assets/bag.png";
import "./Navbar.css";
import { Link } from "react-router";
export function Navbar({ search, textSize = "Large" }) {
  const textSizes = textSize === "Large" ? "text-xl" : "text-sm";
  const [isOpen, UseIsOpen] = useState(false);
  function toggleSidebar() {
    UseIsOpen(!isOpen);
    console.log(isOpen);
  }
  return (
    <div className="Navbar">
      <div className={`navbar-con ${textSizes} ${isOpen ? "active" : ""}`}>
        <Link to="\" className="home-path">
          <img className={textSizes} src={logo} alt="" />
        </Link>
        <Link to="\" className="home-path">
        
          <h3>HOME</h3>
        </Link>
        <h3>PRODUCT</h3>
        <h3>ABOUT</h3>

        {search ? (
          <div className="search-bar">
            <input placeholder="🔎" type="text" size={30} />
            <button className="Nav-Button">Search</button>
          </div>
        ) : null}
      </div>
      <div className={`menu ${isOpen ? "active" : ""}`} onClick={toggleSidebar}>
        <div className={`bar1 ${isOpen ? "active" : ""}`}></div>
        <div className={`bar2 ${isOpen ? "active" : ""}`}></div>
        <div className={`bar3 ${isOpen ? "active" : ""}`}></div>
      </div>
    </div>
  );
}
