import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";
import { useContext } from "react";
import { AppContext } from "./context/AppContext";

export default function App() {
  const { theme } = useContext(AppContext);

  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </div>
  );
}