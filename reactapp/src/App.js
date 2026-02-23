// import React, { useState, useEffect } from "react";
// import { Routes, Route, Link } from "react-router-dom";
// import Home from "./components/Home";
// import EventList from "./components/EventList";
// import EventForm from "./components/EventForm";
// import CalendarView from "./components/CalendarView";
// import Footer from "./components/Footer";
// import Login from "./components/Login";
// import Register from "./components/Register";
// import ProtectedRoute from "./components/ProtectedRoute"; 
// import Notifications from "./components/Notifications"; 
// import Feedback from "./components/Feedback"; 
// import { getEvents, createEvent, rsvpToEvent, addNotification } from "./api";
// import "./App.css";

// function App() {
//   const [events, setEvents] = useState([]);
//   const [user, setUser] = useState(null);
//   const [currentEvent, setCurrentEvent] = useState(null);

//   // Fetch events on mount
//   useEffect(() => {
//     getEvents().then(res => {
//       if (res && res.data) {
//         const normalized = res.data.map(ev => ({
//           ...ev,
//           attendees: Array.isArray(ev.attendees) ? ev.attendees : [],
//         }));
//         setEvents(normalized);
//       }
//     });
//   }, []);

//   // ================= Handle RSVP =================
//   const handleRSVP = async (eventId) => {
//     if (!user) return alert("Login first to RSVP");
//     const name = user.name || user.email;
//     await rsvpToEvent(eventId, name, user.id);

//     // Refresh events
//     const res = await getEvents();
//     if (res && res.data) {
//       const normalized = res.data.map(ev => ({
//         ...ev,
//         attendees: Array.isArray(ev.attendees) ? ev.attendees : [],
//       }));
//       setEvents(normalized);
//     }
//   };

//   // ================= Handle Event Creation =================
//   const handleCreate = async (newEvent) => {
//     const res = await createEvent(newEvent);
//     if (res && res.data) setEvents(prev => [...prev, res.data]);
//   };

//   // ================= Event Reminders =================
//   useEffect(() => {
//     if (!user || events.length === 0) return;

    

//     const interval = setInterval(() => {
//       const now = new Date().getTime();
//       events.forEach(event => {
//         const eventTime = new Date(event.dateTime).getTime();
//         const diff = eventTime - now;

//         // 1 hour reminder
//         if (diff > 0 && diff < 3600000 && event.attendees.includes(user.name)) {
//           addNotification({
//             userId: user.id,
//             message: `Reminder: Event "${event.title}" starts in less than 1 hour!`
//           });
//         }
//       });
//     }, 60000);

//     return () => clearInterval(interval);
//   }, [events, user]);

//   return (
//     <div className="app">
//       <h1>Virtual Event Hosting Platform</h1>

//       <nav style={{ marginBottom: "20px" }}>
//         <Link to="/">Home</Link> |{" "}
//         <Link to="/events">Events</Link> |{" "}
//         <Link to="/create-event">Create Event</Link> |{" "}
//         <Link to="/calendar">Calendar</Link> |{" "}
//         <Link to="/login">Login</Link> |{" "}
//         <Link to="/register">Register</Link>
//       </nav>

//       {/* Notifications */}
//       {user && <Notifications user={user}/>}

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route
//           path="/events"
//           element={<EventList events={events} onRSVP={handleRSVP} setCurrentEvent={setCurrentEvent} />}
//         />
//         <Route
//           path="/create-event"
//           element={
//             <ProtectedRoute user={user}>
//               <EventForm onCreate={handleCreate} />
//             </ProtectedRoute>
//           }
//         />
//         <Route path="/calendar" element={<CalendarView events={events} />} />
//         <Route path="/login" element={<Login onLogin={(u) => setUser(u)} />} />
//         <Route path="/register" element={<Register onRegister={(u) => setUser(u)} />} />
//         <Route
//           path="/feedback/:eventId"
//           element={
//             currentEvent && user ? (
//               <Feedback eventId={currentEvent.id} user={user} />
//             ) : (
//               <p style={{ textAlign: "center", marginTop: "20px" }}>
//                 Select an event to give feedback
//               </p>
//             )
//           }
//         />
//       </Routes>

//       <Footer />
//     </div>
//   );
// }

// export default App;
import React, { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import EventList from "./components/EventList";
import EventForm from "./components/EventForm";
import CalendarView from "./components/CalendarView";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Register from "./components/Register";
import ProtectedRoute from "./components/ProtectedRoute"; 
import Notifications from "./components/Notifications"; 
import Feedback from "./components/Feedback"; 
import { getEvents, createEvent, rsvpToEvent, addNotification } from "./api";
import "./App.css";

function App() {
  const [events, setEvents] = useState([]);
  const [user, setUser] = useState(null);
  const [currentEvent, setCurrentEvent] = useState(null);

  // Fetch events on mount
  useEffect(() => {
    getEvents().then(res => {
      if (res && res.data) {
        const normalized = res.data.map(ev => ({
          ...ev,
          attendees: Array.isArray(ev.attendees) ? ev.attendees : [],
        }));
        setEvents(normalized);
      }
    });
  }, []);

  // ================= Handle RSVP =================
  const handleRSVP = async (eventId) => {
    if (!user) return alert("Login first to RSVP");
    const name = user.name || user.email;
    await rsvpToEvent(eventId, name, user.id);

    // Refresh events
    const res = await getEvents();
    if (res && res.data) {
      const normalized = res.data.map(ev => ({
        ...ev,
        attendees: Array.isArray(ev.attendees) ? ev.attendees : [],
      }));
      setEvents(normalized);
    }
  };

  // ================= Handle Event Creation =================
  const handleCreate = async (newEvent) => {
    const res = await createEvent(newEvent);
    if (res && res.data) setEvents(prev => [...prev, res.data]);
  };

  
  // ================= Event Reminders =================
  useEffect(() => {
    if (!user || events.length === 0) return;

    const interval = setInterval(() => {
      const now = new Date().getTime();
      events.forEach(event => {
        const eventTime = new Date(event.dateTime).getTime();
        const diff = eventTime - now;

        // 1 hour reminder
        if (diff > 0 && diff < 3600000 && event.attendees.includes(user.name)) {
          addNotification({
            userId: user.id,
            message: `Reminder: Event "${event.title}" starts in less than 1 hour!`
          });
        }
      });
    }, 60000);

    return () => clearInterval(interval);
  }, [events, user]);

  // ================= Logout =================
  const handleLogout = () => {
    setUser(null);
    alert("You have been logged out.");
  };

  // ================= Navbar Button Styles =================
  const navBtnStyle = {
    padding: "8px 16px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#007acc",
    color: "white",
    fontSize: "14px",
    fontWeight: "500",
    transition: "background 0.3s",
  };

  
  return (
    <div className="app">
      <h1>Virtual Event Hosting Platform</h1>

      {/* Navbar */}
      <nav style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <Link to="/"><button style={navBtnStyle}>Home</button></Link>
        <Link to="/events"><button style={navBtnStyle}>Events</button></Link>
        <Link to="/create-event"><button style={navBtnStyle}>Create Event</button></Link>
        <Link to="/calendar"><button style={navBtnStyle}>Calendar</button></Link>

        {!user ? (
          <>
            <Link to="/login"><button style={navBtnStyle}>Login</button></Link>
            <Link to="/register"><button style={navBtnStyle}>Register</button></Link>
          </>
        ) : (
          <button style={{ ...navBtnStyle, backgroundColor: "red" }} onClick={handleLogout}>
            Logout
          </button>
        )}
      </nav>

      {/* Notifications */}
      {user && <Notifications user={user} />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/events"
          element={<EventList events={events} onRSVP={handleRSVP} setCurrentEvent={setCurrentEvent} />}
        />
        <Route
          path="/create-event"
          element={
            <ProtectedRoute user={user}>
              <EventForm onCreate={handleCreate} />
            </ProtectedRoute>
          }
        />
        <Route path="/calendar" element={<CalendarView events={events} />} />
        <Route path="/login" element={<Login onLogin={(u) => setUser(u)} />} />
        <Route path="/register" element={<Register onRegister={(u) => setUser(u)} />} />
        <Route
          path="/feedback/:eventId"
          element={
            currentEvent && user ? (
              <Feedback eventId={currentEvent.id} user={user} />
            ) : (
              <p style={{ textAlign: "center", marginTop: "20px" }}>
                Select an event to give feedback
              </p>
            )
          }
        />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
