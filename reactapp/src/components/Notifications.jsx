// File: src/components/Notifications.jsx
import React, { useEffect, useState } from "react";
import { getNotifications, markNotificationRead } from "../api";

const Notifications = ({ user }) => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (user) {
      getNotifications(user.id).then(res => setNotifications(res.data));
    }
  }, [user]);

  const handleRead = async (id) => {
    await markNotificationRead(id);
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  if (!notifications.length) return <p>No notifications.</p>;

  return (
    <div style={{ maxWidth: "500px", margin: "20px auto" }}>
      <h3>Notifications</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {notifications.map(n => (
          <li key={n.id} style={{
            marginBottom: "10px",
            padding: "10px",
            backgroundColor: n.read ? "#f0f0f0" : "#e1f5fe",
            borderRadius: "6px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}>
            <span>{n.message}</span>
            {!n.read && <button onClick={() => handleRead(n.id)} style={{
              padding: "5px 10px",
              fontSize: "14px",
              cursor: "pointer",
              borderRadius: "4px",
              border: "none",
              backgroundColor: "#007acc",
              color: "white"
            }}>Mark as read</button>}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Notifications;