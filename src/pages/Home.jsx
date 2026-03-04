import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { motion } from "framer-motion";

export default function Home() {
  const { theme, user } = useContext(AppContext);

  return (
    <div style={{
      background: theme === "dark"
        ? "linear-gradient(135deg, #1f1f1f, #3a3a3a)"
        : "linear-gradient(135deg, #e0f7fa, #e1bee7)",
      minHeight: "100vh",
      padding: "50px",
      textAlign: "center"
    }}>
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        👩‍💻 Welcome {user.name}
      </motion.h1>

      <p style={{ fontSize: "18px", marginTop: "10px" }}>
        AI & ML Dashboard Management System
      </p>

      <div style={{
        marginTop: "40px",
        display: "flex",
        justifyContent: "center",
        gap: "30px",
        flexWrap: "wrap"
      }}>
        {["Redux Toolkit", "Context API", "React Router", "Modern UI"].map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.1 }}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              width: "200px",
              boxShadow: "0 6px 15px rgba(0,0,0,0.1)"
            }}
          >
            <h4>{item}</h4>
          </motion.div>
        ))}
      </div>
    </div>
  );
}