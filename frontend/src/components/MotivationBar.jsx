// MotivationBar.jsx
import React, { useState, useEffect } from "react";

export default function MotivationBar({ gender = "male" }) {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [musicList, setMusicList] = useState([]);
  const [audio, setAudio] = useState(null);

  // Quotes for male/female
  const quotes = {
    male: [
      "💪 Keep pushing, your strength is growing every day!",
      "🔥 Energy is everything — fuel your body and mind!",
      "🌟 Small steps lead to big results, stay consistent!",
      "🏋️‍♂️ Every rep counts, every healthy choice matters!"
    ],
    female: [
      "💖 Shine bright, your health is your power!",
      "🌸 Every step you take matters — keep going!",
      "🌟 You are strong, capable, and unstoppable!",
      "🧘‍♀️ Balance is key — nurture your body and mind!"
    ]
  };

  // Pick safe list of quotes
  const genderQuotes = quotes[gender] || ["Stay motivated!"];

  // Change quote every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % genderQuotes.length);
    }, 10000); // 10 seconds
    return () => clearInterval(interval);
  }, [gender, genderQuotes]);

  // Add music file
  const handleAddMusic = (e) => {
    if (e.target.files.length > 0) {
      const file = e.target.files[0];
      const fileURL = URL.createObjectURL(file);
      setMusicList((prev) => [...prev, { name: file.name, url: fileURL }]);
      e.target.value = null;
    }
  };

  // Play selected music
  const playMusic = (src) => {
    if (audio) {
      audio.pause();
      audio.currentTime = 0; 
    }
    const newAudio = new Audio(src);
    newAudio.play();
    setAudio(newAudio);
  };

  // Delete music
  const deleteMusic = (index) => {
    setMusicList((prev) => {
      const toDelete = prev[index]; 
  
      if (audio && toDelete.url === audio.src) {
        audio.pause();
        setAudio(null);
      }
  
      // Free up memory for this file
      URL.revokeObjectURL(toDelete.url);
  
      return prev.filter((_, i) => i !== index);
    });
  };
  

  return (
    <div style={styles.bar}>
      <p style={styles.quote}>{genderQuotes[quoteIndex]}</p>

      <div style={styles.musicSection}>
        <label htmlFor="musicUpload" style={styles.uploadLabel}>
          🎵 Choose Music
        </label>
        <input
          id="musicUpload"
          type="file"
          accept="audio/*"
          onChange={handleAddMusic}
          style={{ display: "none" }}
        />

        {musicList.length > 0 && (
          <ul style={styles.musicList}>
            {musicList.map((music, i) => (
              <li key={i} style={styles.musicItem}>
                <span style={{ flex: 1, textAlign: "left" }}>
                  🎶 {music.name}
                </span>
                <button onClick={() => playMusic(music.url)} style={styles.musicBtn}>
                  ▶ Play
                </button>
                <button onClick={() => deleteMusic(i)} style={styles.musicBtn}>
                  ❌ Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

// Styles
const styles = {
  bar: {
    width: "100%",
    backgroundColor: "#40916c",
    color: "white",
    padding: "15px 20px",
    textAlign: "center",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  quote: {
    fontSize: "18px",
    fontWeight: "600",
  },
  musicSection: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "8px",
  },
  uploadLabel: {
    display: "inline-block",
    padding: "8px 15px",
    borderRadius: "8px",
    backgroundColor: "#2d6a4f",
    color: "white",
    cursor: "pointer",
    fontWeight: "500",
  },
  musicList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    width: "100%",
    maxWidth: "300px",
  },
  musicItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
  },
  musicBtn: {
    padding: "5px 10px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    backgroundColor: "#2d6a4f",
    color: "white",
    fontWeight: "500",
  },
};
