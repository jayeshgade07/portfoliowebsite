import React from "react";

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <ul style={styles.menu}>
        <li><a href="#home" style={styles.link}>Home</a></li>
        <li><a href="#about" style={styles.link}>About</a></li>
        <li><a href="#skills" style={styles.link}>Skills</a></li>
        <li><a href="#projects" style={styles.link}>Projects</a></li>
        <li><a href="#contacts" style={styles.link}>Contacts</a></li>
      </ul>
    </nav>
  );
};

const styles = {
  nav: {
    width: "100%",
    height: "60px",                     // increased height
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#3b3c3d",         // soft light blue-gray
    position: "sticky",
    top: 0,
    zIndex: 1000,
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
  },
  menu: {
    listStyle: "none",
    display: "flex",
    gap: "55px",                        // more spacing between items
    margin: 0,
    padding: 0,
  },
  link: {
    textDecoration: "none",
    color: "#f5f6f8",                   // dark navy (professional)
    fontSize: "17px",                   // slightly bigger font
    fontWeight: "500",
    letterSpacing: "0.5px",
    transition: "color 0.3s ease",
  },
};

export default Navbar;
