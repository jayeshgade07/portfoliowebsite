import React from "react";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p style={styles.copy}>
        © 2026 Jayesh Gade. All rights reserved.
      </p>

      <div style={styles.links}>
        <a href="mailto:jayeshgade88@gmail.com" style={styles.link}>
          Email
        </a>
        <a
          href="https://www.linkedin.com/in/jayesh-sudhir-gade/"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/jayeshgade07"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
        >
          GitHub
        </a>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    width: "100%",
    backgroundColor: "#151516",   // light neutral footer
    padding: "25px 20px",
    textAlign: "center",
    borderTop: "1px solid #242527",
  },

  copy: {
    fontSize: "14px",
    color: "#cbcfda",            // soft navy gray
    marginBottom: "10px",
    fontWeight: "400",
  },

  links: {
    display: "flex",
    justifyContent: "center",
    gap: "22px",
  },

  link: {
    fontSize: "14px",
    color: "#f0f0f7",            // same blue as buttons
    textDecoration: "none",
    fontWeight: "500",
  },
};

export default Footer;
