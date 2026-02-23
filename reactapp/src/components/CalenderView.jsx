import React, { useState } from 'react';
import './CalendarView.css';

const CalendarView = ({ events, onRSVP }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [rsvpName, setRsvpName] = useState('');

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const navigateMonth = (direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + direction);
      return newDate;
    });
  };

  const getEventsForDay = (day) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return events.filter(event => {
      const eventDate = new Date(event.dateTime);
      return eventDate.toDateString() === date.toDateString();
    });
  };

  const handleEventClick = (event) => {
    setSelectedEvent(event);
    setRsvpName('');
  };

  const handleRSVPSubmit = (e) => {
    e.preventDefault();
    if (rsvpName.trim() && selectedEvent) {
      onRSVP(selectedEvent.id, rsvpName);
      setSelectedEvent(null);
      setRsvpName('');
    }
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayEvents = getEventsForDay(day);
      const isToday = new Date().toDateString() === new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toDateString();
      
      days.push(
        <div key={day} className={`calendar-day ${isToday ? 'today' : ''}`}>
          <div className="day-number">{day}</div>
          <div className="day-events">
            {dayEvents.slice(0, 2).map(event => (
              <div
                key={event.id}
                className="event-indicator"
                onClick={() => handleEventClick(event)}
                title={event.title}
              >
                {event.title}
              </div>
            ))}
            {dayEvents.length > 2 && (
              <div className="more-events">+{dayEvents.length - 2} more</div>
            )}
          </div>
        </div>
      );
    }

    return days;
  };

  return (
    <div className="calendar-view">
      <div className="calendar-header">
        <button className="nav-button" onClick={() => navigateMonth(-1)}>
          ‹
        </button>
        <h2 className="calendar-title">
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h2>
        <button className="nav-button" onClick={() => navigateMonth(1)}>
          ›
        </button>
      </div>

      <div className="calendar-grid">
        <div className="calendar-weekday">Sun</div>
        <div className="calendar-weekday">Mon</div>
        <div className="calendar-weekday">Tue</div>
        <div className="calendar-weekday">Wed</div>
        <div className="calendar-weekday">Thu</div>
        <div className="calendar-weekday">Fri</div>
        <div className="calendar-weekday">Sat</div>
        {renderCalendarDays()}
      </div>

      {selectedEvent && (
        <div className="modal-overlay" onClick={() => setSelectedEvent(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedEvent(null)}
            >
              ×
            </button>
            <h3>{selectedEvent.title}</h3>
            <p className="event-description">{selectedEvent.description}</p>
            <div className="event-details">
              <p><strong>Date & Time:</strong> {new Date(selectedEvent.dateTime).toLocaleString()}</p>
              <p><strong>Organizer:</strong> {selectedEvent.organizerName}</p>
              {selectedEvent.eventLink && (
                <p><strong>Event Link:</strong>
                  <a href={selectedEvent.eventLink} target="_blank" rel="noopener noreferrer">
                    {selectedEvent.eventLink}
                  </a>
                </p>
              )}
              <p><strong>Attendees:</strong> {selectedEvent.attendees?.length || 0}</p>
            </div>

            <form onSubmit={handleRSVPSubmit} className="rsvp-form">
              <input
                type="text"
                placeholder="Enter your name to RSVP"
                value={rsvpName}
                onChange={(e) => setRsvpName(e.target.value)}
                className="rsvp-input"
                required
              />
              <button type="submit" className="rsvp-button">
                RSVP to Event
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarView;