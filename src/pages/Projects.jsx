import { motion } from "framer-motion";

const projects = [
  { title: "AI Chatbot", tech: "Python, NLP", status: "Completed" },
  { title: "Heart Disease Prediction", tech: "ML, SVM", status: "Completed" },
  { title: "E-Commerce Dashboard", tech: "React, Redux", status: "Ongoing" }
];

export default function Projects() {
  return (
    <div style={{
      padding: "50px",
      minHeight: "100vh",
      background: "linear-gradient(135deg, #c3cfe2, #c3e0e5)"
    }}>
      <h1 style={{ textAlign: "center" }}>📁 My Projects</h1>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "30px",
        marginTop: "40px",
        flexWrap: "wrap"
      }}>
        {projects.map((proj, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.08 }}
            style={{
              background: "white",
              padding: "25px",
              width: "250px",
              borderRadius: "15px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
            }}
          >
            <h3>{proj.title}</h3>
            <p><strong>Tech:</strong> {proj.tech}</p>
            <p><strong>Status:</strong> {proj.status}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}