import React from "react";

const Projects = () => {
  return (
    <div id="projects" style={styles.bg}>

      <h1 style={styles.title}>Projects</h1>

      {/* Project 1 */}
      <div style={styles.project}>
        <h2 style={styles.projectTitle}>QuickGPT – Full-Stack AI Chatbot</h2>

        <p style={styles.desc}>
          A full-stack AI chatbot built using the MERN stack. The application
          integrates OpenAI and Gemini APIs for text and image generation and
          includes a payment-based subscription system.
        </p>

        <ul style={styles.list}>
          <li>MERN stack (MongoDB, Express, React, Node.js)</li>
          <li>OpenAI & Gemini API integration</li>
          <li>Payment-based subscription system</li>
          <li>Cloud image generation using ImageKit</li>
          <li>Fully responsive UI across devices</li>
        </ul>

        <a
          href="https://quickgpt-rose.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.linkBtn}
        >
          Live Demo
        </a>
      </div>

      {/* Project 2 */}
      <div style={styles.project}>
        <h2 style={styles.projectTitle}>
          Employee Management System (ASP.NET Web Forms)
        </h2>

        <p style={styles.desc}>
          A web-based application developed to manage employees, departments, and
          contact details using ASP.NET Web Forms and SQL Server.
        </p>

        <ul style={styles.list}>
          <li>CRUD operations using C# and SQL Server</li>
          <li>GridView and master pages for UI</li>
          <li>Layered architecture for clean separation of concerns</li>
          <li>Responsive and user-friendly interface</li>
        </ul>
      </div>

      {/* Project 3 */}
      <div style={styles.project}>
        <h2 style={styles.projectTitle}>
          JayStore – Frontend E-Commerce Website
        </h2>

        <p style={styles.desc}>
          A responsive e-commerce frontend website built using HTML, CSS, and
          JavaScript focusing on clean UI and smooth user experience.
        </p>

        <ul style={styles.list}>
          <li>Product listings and offers section</li>
          <li>Testimonials and navigation UI</li>
          <li>Responsive layout for all screen sizes</li>
        </ul>
      </div>

    </div>
  );
};

const styles = {
  /* Full width background */
  bg: {
    width: "100%",
    backgroundColor: "#b4d1f0",
    padding: "80px 60px",
  },

  title: {
    fontSize: "32px",
    fontWeight: "700",
    marginBottom: "60px",
    textAlign: "center",
    color: "#0f172a",
  },

  project: {
    maxWidth: "1100px",
    margin: "0 auto 70px",
  },

  projectTitle: {
    fontSize: "22px",
    fontWeight: "600",
    marginBottom: "12px",
    color: "#0f172a",
  },

  desc: {
    fontSize: "15px",
    color: "#334155",
    marginBottom: "18px",
    lineHeight: "1.7",
  },

  list: {
    paddingLeft: "20px",
    marginBottom: "25px",
    color: "#334155",
    lineHeight: "1.7",
  },

  linkBtn: {
    display: "inline-block",
    padding: "10px 24px",
    border: "2px solid #0f172a",
    textDecoration: "none",
    color: "#0f172a",
    borderRadius: "999px",
    fontWeight: "600",
  },
};

export default Projects;
