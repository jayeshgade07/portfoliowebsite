import React from "react";

const About = () => {
  return (
    <div id="about" style={styles.bg}>
      <div style={styles.container}>

        <h1 style={styles.title}>About Me</h1>

        <p style={styles.text}>
          I am a Computer Science undergraduate specializing in Cyber Security with a
          strong foundation in Data Structures & Algorithms, C++, and Full-Stack Web
          Development. I enjoy solving problems and building practical software
          solutions.
        </p>

        <div style={styles.section}>
          <h2 style={styles.subTitle}>Education</h2>

          <div style={styles.eduBlock}>
            <h3 style={styles.eduTitle}>
              B.Tech – Computer Science & Engineering (Cyber Security)
            </h3>
            <p style={styles.eduText}>
              Shri Ramdeobaba College of Engineering and Management
            </p>
            <p style={styles.eduText}>CGPA: 8.79 (Third Year)</p>
          </div>

          <div style={styles.eduBlock}>
            <h3 style={styles.eduTitle}>Senior Secondary (12th – CBSE)</h3>
            <p style={styles.eduText}>
              Prerna International School – 86.8%
            </p>
          </div>

          <div style={styles.eduBlock}>
            <h3 style={styles.eduTitle}>Secondary (10th – CBSE)</h3>
            <p style={styles.eduText}>
              School of Scholars – 95.4%
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

const styles = {
  bg: {
    width: "100%",
    backgroundColor: "#b4d1f0",   // SAME background as Home
    padding: "80px 0",
  },

  container: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "0 20px",
  },

  title: {
    fontSize: "32px",
    fontWeight: "700",
    marginBottom: "20px",
    textAlign: "center",
    color: "#0f172a",
  },

  text: {
    fontSize: "16px",
    color: "#334155",
    lineHeight: "1.7",
    textAlign: "center",
    marginBottom: "40px",
  },

  section: {
    marginTop: "20px",
  },

  subTitle: {
    fontSize: "24px",
    fontWeight: "600",
    marginBottom: "20px",
    color: "#0f172a",
  },

  eduBlock: {
    marginBottom: "20px",
  },

  eduTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1e293b",
  },

  eduText: {
    fontSize: "15px",
    color: "#334155",
  },
};

export default About;
