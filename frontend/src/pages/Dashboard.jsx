// frontend/src/pages/Dashboard.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./dashboard.css";
import Sidebar from "../components/Sidebar";
import SocialFooter from "../components/SocialFooter";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer"



function Dashboard() {
  const navigate = useNavigate();

  // Safely parse user
  let storedUser = null;
  try {
    const userData = localStorage.getItem("user");
    storedUser =
      userData && userData !== "undefined" ? JSON.parse(userData) : null;
  } catch {
    storedUser = null;
  }

  // Load habits from localStorage
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem("habits");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            name: "Morning Run",
            completed: false,
            date: new Date().toLocaleString(),
          },
          {
            id: 2,
            name: "Read 20 Pages",
            completed: false,
            date: new Date().toLocaleString(),
          },
        ];
  });

  const [showForm, setShowForm] = useState(false);
  const [newHabit, setNewHabit] = useState("");

  // Save habits to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const handleAddHabit = () => {
    if (!newHabit.trim()) return;
    const newItem = {
      id: Date.now(),
      name: newHabit,
      completed: false,
      date: new Date().toLocaleString(),
    };
    setHabits([...habits, newItem]);
    setNewHabit("");
    setShowForm(false);
  };

  const handleDelete = (id) => {
    setHabits(habits.filter((h) => h.id !== id));
  };

  const toggleComplete = (id) => {
    setHabits(
      habits.map((habit) =>
        habit.id === id ? { ...habit, completed: !habit.completed } : habit
      )
    );
  };

  // Progress calculation
  const completedCount = habits.filter((h) => h.completed).length;
  const totalCount = habits.length;

  return (
    <>
    <Navbar />
    <div className="dashboard-layout">
      {/* Sidebar only inside dashboard */}
      <Sidebar className="sidebar" habits={habits} completedCount={completedCount} />

      <div className="dashboard-content">
       
        <p className="dashboard-info">
          Welcome {storedUser ? storedUser.name : "Guest"} 👋 <br />
          {storedUser && <small>{storedUser.email}</small>}
        </p>

        {/* Progress */}
        <div className="progress">
          <p>
            Progress: {completedCount}/{totalCount} habits completed
          </p>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${(completedCount / totalCount) * 100 || 0}%`,
              }}
            />
          </div>
        </div>

        {/* Add Habit Button */}
        <button className="dashboard-btn" onClick={() => setShowForm(true)}>
          Add New Habit
        </button>

        {/* Add Habit Form */}
        {showForm && (
          <div className="habit-form">
            <input
              type="text"
              placeholder="Enter habit name"
              value={newHabit}
              onChange={(e) => setNewHabit(e.target.value)}
            />
            <button className="dashboard-btn" onClick={handleAddHabit}>
              Save
            </button>
          </div>
        )}

        {/* Habit Cards */}
        <div className="habit-list">
          {habits.map((habit) => (
            <div
              className={`habit-card ${habit.completed ? "completed" : ""}`}
              key={habit.id}
            >
              <h3>{habit.name}</h3>
              <p className="habit-date">Added: {habit.date}</p>
              <button
                className={`mark-btn ${habit.completed ? "done" : ""}`}
                onClick={() => toggleComplete(habit.id)}
              >
                {habit.completed ? "Completed ✅" : "Mark Complete"}
              </button>
              <button
                className="delete-btn"
                onClick={() => handleDelete(habit.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
    <SocialFooter />
    <Footer />
     </>

  );
}

export default Dashboard;
