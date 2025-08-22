import React from "react";
import './navbar.css';

const NavBar = () => {
  return (
    <nav className="navbar">
      <ul className="navbar-ul">
        <li className="navbar-li"><a href="/">Home</a></li>
        <li className="navbar-li"><a href="/about">About</a></li>
        <li className="navbar-li"><a href="/contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default NavBar;