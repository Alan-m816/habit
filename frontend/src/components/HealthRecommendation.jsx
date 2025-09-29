import React, { useState } from "react";
import "./HealthRecommendation.css"
import MotivationBar from "./MotivationBar";

export default function HealthRecommendation() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male"); 
  const [result, setResult] = useState(null);

  const calculateRecommendation = () => {
    if (!weight || !height || !age || !gender) return;

    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseInt(age);

    // BMR calculation: Mifflin–St Jeor
    let bmr;
    if (gender === "male") {
      bmr = 10 * w + 6.25 * h - 5 * a + 5;
    } else {
      bmr = 10 * w + 6.25 * h - 5 * a - 161;
    }

    const dailyCalories = Math.round(bmr * 1.2); // sedentary
    const water = Math.round(w * 35); // ml

    // Foods to avoid
    let avoid = [];
    if (gender === "male") {
      avoid = dailyCalories > 2200
        ? ["Sugary drinks", "Fried foods", "Processed snacks"]
        : ["Excess sugar", "Deep fried foods"];
    } else {
      avoid = dailyCalories > 1800
        ? ["Sugary drinks", "Fried foods", "Processed snacks"]
        : ["Excess sugar", "Deep fried foods"];
    }

    const suggested = ["Vegetables", "Fruits", "Lean protein", "Whole grains"];

    // Motivation message
    let motivation = "";
    if (dailyCalories < 1800) {
      motivation = "Your body needs fuel — eat balanced meals and don’t skip! 💪";
    } else if (dailyCalories > 2500) {
      motivation = "Stay active and choose whole foods to keep your energy steady ⚡";
    } else {
      motivation = "You’re in a great balance zone — keep it up and stay consistent 🌟";
    }

    // Hydration motivation
    const waterLiters = (water / 1000).toFixed(2);
    const hydrationMsg = `Try to sip water throughout the day. ${waterLiters} L is your target! 💧`;

    setResult({
      dailyCalories,
      water,
      waterLiters,
      avoid,
      suggested,
      motivation,
      hydrationMsg,
    });
  };

  return (
    <>
    <MotivationBar />
    <div className="recommendation-card">
      <h2>📝 Health Recommendation</h2>

      <div className="input-group">
        <label>Weight (kg)</label>
        <input
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="e.g. 50"
        />
      </div>

      <div className="input-group">
        <label>Height (cm)</label>
        <input
          type="number"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          placeholder="e.g. 160"
        />
      </div>

      <div className="input-group">
        <label>Age (years)</label>
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="e.g. 25"
        />
      </div>

      <div className="input-group">
        <label>Gender</label>
        <select value={gender} onChange={(e) => setGender(e.target.value)}>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
      </div>

      <button onClick={calculateRecommendation}>Get Recommendation</button>

      {result && (
        <div className="result">
          <h3>✨ Your Personalized Health Plan</h3>
          <p><strong>Calories:</strong> You need about {result.dailyCalories} kcal/day.</p>
          <p><strong>Water:</strong> {result.water} ml ({result.waterLiters} L) per day.</p>
          <p><strong>Foods to Avoid:</strong> {result.avoid.join(", ")}</p>
          <p><strong>Suggested Foods:</strong> {result.suggested.join(", ")}</p>
          <p className="motivation"><em>{result.motivation}</em></p>
          <p className="hydration"><em>{result.hydrationMsg}</em></p>
          <p className="closing">🌱 Remember, small daily choices create big long-term results!</p>
        </div>
      )}
    </div>
    </>
  );
}
