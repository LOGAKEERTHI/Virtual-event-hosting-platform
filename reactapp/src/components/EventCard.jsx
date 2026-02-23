import React from "react";
import "./EventCard.css";

const EventCard = ({ event, onRSVP }) => {
  return (
    <div className="event-card">
      <h3>{event.title}</h3>
      <p>{event.description}</p>
      <p><strong>Date:</strong> {new Date(event.dateTime).toLocaleString()}</p>
      <p><strong>Organizer:</strong> {event.organizerName}</p>
      <p><strong>Attendees:</strong> {event.attendees.length}</p>
      {event.eventLink && (
        <p>
          <a href={event.eventLink} target="_blank" rel="noreferrer">
            Join Event
          </a>
        </p>
      )}
      <button onClick={() => onRSVP(event.id)}>RSVP</button>
    </div>
  );
};

export default EventCard;