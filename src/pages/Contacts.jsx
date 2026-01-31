import React from "react";

const Contacts = () => {
  return (
    <div id="contacts" style={styles.bg}>
      <div style={styles.container}>

        <h1 style={styles.title}>Contact</h1>

        <p style={styles.text}>
          Feel free to reach out to me for opportunities, collaborations, or any
          professional discussion.
        </p>

        {/* Contact details */}
        <div style={styles.card}>
          <p style={styles.info}>
            <strong>Email:</strong>{" "}
            <a href="mailto:jayeshgade88@gmail.com" style={styles.link}>
              jayeshgade88@gmail.com
            </a>
          </p>

          <p style={styles.info}>
            <strong>LinkedIn:</strong>{" "}
            <a
              href="https://www.linkedin.com/in/jayesh-sudhir-gade/"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.link}
            >
              linkedin.com/in/jayesh-sudhir-gade
            </a>
          </p>

          <p style={styles.info}>
            <strong>GitHub:</strong>{" "}
            <a
              href="https://github.com/jayeshgade07"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.link}
            >
              github.com/jayeshgade07
            </a>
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
    backgroundColor: "#b4d1f0",   // SAME as all sections
    padding: "80px 0",
  },

  /* Centered content */
  container: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "0 20px",
    textAlign: "center",
  },

  title: {
    fontSize: "32px",
    fontWeight: "700",
    marginBottom: "15px",
    color: "#0f172a",
  },

  text: {
    fontSize: "16px",
    color: "#334155",
    marginBottom: "30px",
  },

  card: {
    backgroundColor: "#f5ebeb",
    borderRadius: "12px",
    padding: "30px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
  },

  info: {
    fontSize: "16px",
    marginBottom: "15px",
    color: "#0f172a",
  },

  link: {
    color: "#2563eb",
    textDecoration: "none",
    fontWeight: "500",
  },
};

export default Contacts;
