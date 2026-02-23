import React, { useState } from 'react';

const EventForm = ({ onCreate }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [organizerName, setOrganizerName] = useState("");
  const [eventLink, setEventLink] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate({
      title, description, dateTime, organizerName, eventLink, attendees: [],
    });
    setTitle(""); setDescription(""); setDateTime(""); setOrganizerName(""); setEventLink("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Event</h2>
      <input placeholder="Event Title" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <input type="datetime-local" value={dateTime} onChange={e => setDateTime(e.target.value)} />
      <input placeholder="Organizer Name" value={organizerName} onChange={e => setOrganizerName(e.target.value)} />
      <input placeholder="Event Link" value={eventLink} onChange={e => setEventLink(e.target.value)} />
      <button type="submit">Create Event</button>
    </form>
  );
};

export default EventForm;

