import React, { useState, useEffect } from "react";
import { getEvents } from "../api";
import { useNavigate } from "react-router-dom"; // ✅ new import

const EventList = ({ events: propsEvents, onRSVP = () => {}, setCurrentEvent }) => {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate(); // ✅ for navigating to feedback
  const effectiveEvents = propsEvents && propsEvents.length > 0 ? propsEvents : events;

  useEffect(() => {
    if ((!propsEvents || propsEvents.length === 0)) {
      getEvents().then((res) => {
        if (res && res.data) {
          const normalized = res.data.map(ev => ({
            ...ev,
            attendees: Array.isArray(ev.attendees) ? ev.attendees : [],
          }));
          setEvents(normalized);
        }
      });
    }
  }, [propsEvents]);

  if (!effectiveEvents || effectiveEvents.length === 0) {
    return <p>No events available</p>;
  }

  return (
    <div data-testid="event-list">
      <h2>Event List</h2>
      {effectiveEvents.map((event) => (
        <div 
          key={event.id} 
          data-testid={`event-item-${event.id}`} 
          className="event-card"
          style={{ cursor: setCurrentEvent ? "pointer" : "default" }}
        >
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <p><strong>Date:</strong> {new Date(event.dateTime).toLocaleString()}</p>
          <p><strong>Organizer:</strong> {event.organizerName}</p>
          <p><strong>Attendees:</strong> {(event.attendees && event.attendees.length) || 0}</p>
          {event.eventLink && event.eventLink.trim() !== "" && (
            <p>
              <a
                href={event.eventLink}
                target="_blank"
                rel="noreferrer"
                data-testid={`join-link-${event.id}`}
              >
                Join Event
              </a>
            </p>
          )}
          <button
            data-testid={`btn-rsvp-${event.id}`}
            onClick={() => {
              const name = window.prompt("Enter your name:");
              if (name) {
                onRSVP(event.id, name);
              }
            }}
          >
            RSVP
          </button>

          {/* ✅ Feedback button */}
          {setCurrentEvent && (
            <button
              style={{ marginLeft: "10px", backgroundColor: "#28a745" }}
              onClick={() => {
                setCurrentEvent(event);
                navigate(`/feedback/${event.id}`);
              }}
            >
              Give Feedback
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default EventList;

       