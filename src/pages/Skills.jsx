import React from "react";

const Skills = () => {
  return (
    <div id="skills" style={styles.bg}>
      <div style={styles.container}>

        <h1 style={styles.title}>Skills</h1>

        {/* Frontend */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Frontend</h2>
          <p style={styles.items}>
            HTML, CSS, JavaScript, React.js
          </p>
        </div>

        {/* Backend */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Backend</h2>
          <p style={styles.items}>
            Node.js, Express.js, MongoDB
          </p>
          <p style={styles.items}>
            C#, ASP.NET, SQL Server
          </p>
        </div>

        {/* Programming & DSA */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Programming & DSA</h2>
          <p style={styles.items}>
            C++, Java, Data Structures & Algorithms
          </p>
        </div>

        {/* Tools */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Tools</h2>
          <p style={styles.items}>
            Git, GitHub
          </p>
        </div>

      </div>
    </div>
  );
};

const styles = {
  /* Full width background */
  bg: {
    width: "100%",
    backgroundColor: "#b4d1f0",   // SAME as Home & About
    padding: "80px 0",
  },

  /* Centered content */
  container: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "0 20px",
  },

  title: {
    fontSize: "32px",
    fontWeight: "700",
    marginBottom: "40px",
    textAlign: "center",
    color: "#0f172a",
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "24px",
    marginBottom: "20px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
  },

  cardTitle: {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "10px",
    color: "#0f172a",
  },

  items: {
    fontSize: "15px",
    color: "#334155",
    lineHeight: "1.6",
  },
};

export default Skills;
