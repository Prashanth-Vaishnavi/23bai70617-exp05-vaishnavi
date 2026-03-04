import { useSelector, useDispatch } from "react-redux";
import { useMemo, useContext } from "react";
import { addReport, removeReport } from "../redux/slices/reportsSlice";
import { AppContext } from "../context/AppContext";
import { motion } from "framer-motion";

const Reports = () => {
  const { theme, user } = useContext(AppContext);
  const dispatch = useDispatch();
  const reports = useSelector((state) => state.reports);

  const completedCount = useMemo(() => {
    return reports.filter(r => r.status === "completed").length;
  }, [reports]);

  const handleAdd = () => {
    dispatch(addReport({
      id: Date.now(),
      title: "AI Research Project",
      status: "completed"
    }));
  };

  return (
    <div style={{
      background: theme === "dark" 
        ? "linear-gradient(135deg, #1f1f1f, #2c2c2c)" 
        : "linear-gradient(135deg, #ffe6f0, #e6f0ff)",
      minHeight: "100vh",
      padding: "40px"
    }}>

      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: "center", marginBottom: "20px" }}
      >
        📊 Reports Dashboard - {user.name}
      </motion.h2>

      <motion.div
        whileHover={{ scale: 1.05 }}
        style={{
          background: "#ffffff",
          padding: "20px",
          borderRadius: "15px",
          marginBottom: "20px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
        }}
      >
        <h3>Total Completed Projects: {completedCount}</h3>
        <button 
          onClick={handleAdd}
          style={{
            padding: "10px 20px",
            border: "none",
            borderRadius: "8px",
            background: "#4CAF50",
            color: "white",
            cursor: "pointer"
          }}
        >
          + Add Report
        </button>
      </motion.div>

      <table style={{
        width: "100%",
        background: "white",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
      }}>
        <thead style={{ background: "#4CAF50", color: "white" }}>
          <tr>
            <th style={{ padding: "12px" }}>Title</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {reports.map(report => (
            <motion.tr 
              key={report.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <td style={{ padding: "12px" }}>{report.title}</td>
              <td>{report.status}</td>
              <td>
                <button
                  onClick={() => dispatch(removeReport(report.id))}
                  style={{
                    padding: "6px 12px",
                    background: "#ff4d4d",
                    border: "none",
                    color: "white",
                    borderRadius: "6px",
                    cursor: "pointer"
                  }}
                >
                  Remove
                </button>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};

export default Reports;