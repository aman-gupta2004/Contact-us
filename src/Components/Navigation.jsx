import React from "react";

const Navigation = () => {
  return (
    <nav className="navbar">
      {/* Logo */}
      <img 
        src="/images/image.png"   // correct path
        alt="Contact Us Logo" 
        className="logo" 
      />

      {/* Menu */}
      <ul className="list-items">
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
};

export default Navigation;