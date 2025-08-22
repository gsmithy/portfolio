import React from "react";
import './footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <p>&copy; 2023 Studio App. All rights reserved.</p>
      <ul>
        <li><a href="/privacy">Privacy Policy</a></li>
        <li><a href="/terms">Terms of Service</a></li>
      </ul>
    </footer>
  );
}

export default Footer;