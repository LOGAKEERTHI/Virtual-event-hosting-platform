import React from "react";
import { Link } from "react-router-dom";
import background from "../assets/background.jpg";

const Home = () => {
  return (
    <div
      className="home"
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        minHeight: "100vh",
        color: "#fff",
        textAlign: "center",
        padding: "5rem",
      }}
    >
      <h1>Welcome to Virtual Event Platform</h1>
      <p>Join, Create, and Manage Events Seamlessly</p>
      <div className="home-links">
        <Link to="/events" className="btn">View Events</Link>
        <Link to="/create-event" className="btn">Create Event</Link>
        <Link to="/calendar" className="btn">Calendar</Link>
      </div>
    </div>
  );
};

export default Home;
