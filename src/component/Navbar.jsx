import { useEffect, useRef, useState } from "react";
import logo from "../assets/bag.png";
import "./Navbar.css";
import { Link } from "react-router";
import {
  Broccoli,
  ChevronDown,
  Handbag,
  Jacket,
  Lamp,
  MirrorRound,
  RugbyBall,
  Smartphone,
  SteeringWheel,
} from "lucide-react";
export function Navbar({ search, textSize = "Large" }) {
  const textSizes = textSize === "Large" ? "text-xl" : "text-sm";
  const [isOpen, UseIsOpen] = useState(false);
  const [Dropdown, UseDropdown] = useState(false);
  const dropdownRef = useRef(null);

  console.log(Dropdown);

  useEffect(() => {
    if (!Dropdown) return;

    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        UseDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [Dropdown]);

  function toggleSidebar() {
    UseIsOpen(!isOpen);
    console.log(isOpen);
  }
  return (
    <div ref={dropdownRef} className="Navbar">
      <div className={`navbar-con ${textSizes} ${isOpen ? "active" : ""}`}>
        <Link to="\" className="home-path">
          <img className={textSizes} src={logo} alt="" />
        </Link>
        <Link to="\" className="home-path">
          <h3>HOME</h3>
        </Link>
        <h3
          className="Product-tab"
          onClick={() => UseDropdown((prev) => !prev)}
        >
          PRODUCT
          <ChevronDown size={15} />
          {Dropdown && (
            <div className="dropdown-product">
              <ul>
                <li>
                  <Handbag size={20} />
                  Women's Fashion
                </li>
                <li>
                  <Jacket size={20} />
                  Men's fashion
                </li>
                <li>
                  <MirrorRound size={20} />
                  Beauty & Personal Care
                </li>
                <li>
                  <Lamp size={20} />
                  Home & Living
                </li>
                <li>
                  <Smartphone size={20} />
                  Electronics & Gadgets
                </li>
                <li>
                  <SteeringWheel size={20} />
                  Automotive
                </li>
                <li>
                  <RugbyBall size={20} />
                  Sport
                </li>
                <li>
                  <Broccoli size={20} />
                  Groceries
                </li>
              </ul>
            </div>
          )}
        </h3>

        {search ? (
          <div className="search-bar">
            <input
              placeholder="🔎"
              type="text"
              className="search-input"
              size={30}
            />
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
