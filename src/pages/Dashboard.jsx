import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { theme, toggleTheme, user } = useContext(AppContext);

  return (
    <div style={{
      background: theme === "dark"
        ? "linear-gradient(135deg, #141e30, #243b55)"
        : "linear-gradient(135deg, #f6d365, #fda085)",
      minHeight: "100vh",
      padding: "50px",
      color: "white"
    }}>
      <h1 style={{ textAlign: "center" }}>📊 Performance Dashboard</h1>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "30px",
        marginTop: "40px",
        flexWrap: "wrap"
      }}>
        {[
          { title: "Projects", value: "12" },
          { title: "Completed", value: "8" },
          { title: "Pending", value: "4" }
        ].map((card, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.1 }}
            style={{
              background: "rgba(255,255,255,0.2)",
              padding: "30px",
              borderRadius: "15px",
              width: "200px",
              textAlign: "center"
            }}
          >
            <h3>{card.title}</h3>
            <h2>{card.value}</h2>
          </motion.div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <h3>{user.name}</h3>
        <button
          onClick={toggleTheme}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            background: "#fff",
            color: "#333",
            cursor: "pointer"
          }}
        >
          Toggle Theme
        </button>
      </div>
    </div>
  );
}