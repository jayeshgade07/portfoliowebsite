import React from "react";

const Home = () => {
  return (
    <div id="home" style={styles.container}>
      {/* Name */}
      <h1 style={styles.name}>Jayesh Gade</h1>

      {/* Role */}
      <h2 style={styles.role}>
        Software Engineer | Full-Stack Developer
      </h2>

      {/* Short intro */}
      <p style={styles.desc}>
        Computer Science undergraduate specializing in Cyber Security with strong
        problem-solving skills and hands-on experience in full-stack web development.
      </p>

      {/* About me (small addition) */}
      <p style={styles.about}>
        I am passionate about building scalable web applications, exploring backend
        systems, and continuously improving my skills through real-world projects
        and hands-on development.
      </p>

      {/* Button */}
      <div style={styles.btnBox}>
        <a
          href="/Resume_JayeshGade.pdf"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.btnSecondary}
        >
          Download Resume
        </a>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    padding: "20px",
    backgroundColor: "#b4d1f0",
  },

  name: {
    fontSize: "54px",
    fontWeight: "800",
    marginBottom: "12px",
    color: "#363232",
    letterSpacing: "0.6px",
  },

  role: {
    fontSize: "22px",
    color: "#474e5c",
    marginBottom: "18px",
    fontWeight: "500",
  },

  desc: {
    maxWidth: "650px",
    fontSize: "16px",
    color: "#5b6f8e",
    marginBottom: "14px",
    lineHeight: "1.7",
  },

  about: {
    maxWidth: "650px",
    fontSize: "15px",
    color: "#4a5d75",
    marginBottom: "40px",
    lineHeight: "1.7",
  },

  btnBox: {
    display: "flex",
  },

  btnSecondary: {
  padding: "10px 18px",     // reduced padding
  border: "2px solid #0f172a",
  color: "#d9e0e0",
  textDecoration: "none",
  borderRadius: "999px",
  fontWeight: "500",        // slightly lighter
  fontSize: "14px",         // smaller text
  backgroundColor: "#181818",
  transition: "all 0.3s ease",
},

};

export default Home;
