// File: src/components/Feedback.jsx
import React, { useState } from "react";
import { addFeedback } from "../api";

const Feedback = ({ eventId, user }) => {
  const [feedback, setFeedback] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback) return;

    await addFeedback({ eventId, userId: user.id, feedback });
    setMessage("✅ Feedback submitted successfully!");
    setFeedback("");
  };

  return (
    <div style={{
      maxWidth: "400px",
      margin: "20px auto",
      padding: "15px",
      border: "1px solid #ddd",
      borderRadius: "8px",
      backgroundColor: "#fff"
    }}>
      <h3>Event Feedback</h3>
      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="Enter your feedback..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          rows={4}
          style={{
            width: "100%",
            padding: "10px",
            fontSize: "16px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            resize: "none"
          }}
          required
        />
        <button type="submit" style={{
          marginTop: "10px",
          padding: "8px 16px",
          fontSize: "16px",
          backgroundColor: "#007acc",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}>Submit</button>
      </form>
      {message && <p style={{ marginTop: "10px", color: "green" }}>{message}</p>}
    </div>
  );
};

export default Feedback;