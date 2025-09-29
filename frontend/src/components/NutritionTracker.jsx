import React, { useState, useEffect } from "react";
import "./Nutrition.css"
import MotivationBar from "./MotivationBar";

function NutritionTracker() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch saved logs
  const fetchLogs = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/logs");
      const data = await res.json();
      setLogs(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  // Handle file select
  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  // Upload image and recognize
  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await fetch("http://localhost:5000/api/recognize", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setResult(data);

      // Save log automatically
      await fetch("http://localhost:5000/api/logs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: 1, // demo user
          ...data,
        }),
      });

      fetchLogs();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setFile(null);
      setPreview(null);
    }
  };

  // Delete a log
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/logs/${id}`, {
        method: "DELETE",
      });
      fetchLogs();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
    <MotivationBar />
    <div className="app">
      <h1>🍎 AI Nutrition Tracker</h1>

      <div className="upload-section">
        <input type="file" accept="image/*" onChange={handleFileChange} />
        {preview && <img src={preview} alt="Preview" className="preview" />}
        <button onClick={handleUpload} disabled={loading}>
          {loading ? "Analyzing..." : "Analyze Food"}
        </button>
      </div>

      {result && (
        <div className="result-card">
          <h2>Result</h2>
          <p><strong>{result.item}</strong></p>
          <p>Calories: {result.calories}</p>
          <p>Protein: {result.protein}g</p>
          <p>Fat: {result.fat}g</p>
          <p>Carbs: {result.carbs}g</p>
        </div>
      )}

      <h2>My Logs</h2>
      <div className="logs">
        {logs.map((log) => (
          <div key={log.id} className="log-card">
            <h3>{log.item}</h3>
            <p>Calories: {log.calories}</p>
            <p>Protein: {log.protein}g</p>
            <p>Fat: {log.fat}g</p>
            <p>Carbs: {log.carbs}g</p>
            <button onClick={() => handleDelete(log.id)} className="delete-btn">
              ❌ Delete
            </button>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}

export default NutritionTracker;
