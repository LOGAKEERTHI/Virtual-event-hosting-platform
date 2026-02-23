// src/components/CalendarView.jsx

import React from "react";
import "./CalendarView.css";

const toYMD = (input) => {
  if (!input) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(input)) return input;
  if (typeof input === "string" && input.includes("T")) {
    return input.split("T")[0];
  }
  const d = new Date(input);
  if (!isNaN(d)) return d.toISOString().slice(0, 10);
  return null;
};

const CalendarView = ({ events = [] }) => {
  let displayDate = new Date();

  if (events.length > 0) {
    // find first event with valid dateTime
    const first = events.find(ev => toYMD(ev.dateTime));
    if (first) {
      const parsed = new Date(first.dateTime);
      if (!isNaN(parsed)) {
        displayDate = parsed;
      }
    }
  }

  const year = displayDate.getFullYear();
  const month = displayDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const eventsByDate = events.reduce((acc, ev) => {
    const ds = toYMD(ev.dateTime);
    if (!ds) return acc;
    if (!acc[ds]) acc[ds] = [];
    acc[ds].push(ev);
    return acc;
  }, {});

  return (
    <div data-testid="calendar-container">
      <h2>Event Calendar</h2>
      <div className="calendar">
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
          const mm = String(month + 1).padStart(2, "0");
          const dd = String(day).padStart(2, "0");
          const dateStr = `${year}-${mm}-${dd}`;
          const dayEvents = eventsByDate[dateStr] || [];
          const isEventDay = dayEvents.length > 0;

          return (
            <div
              key={dateStr}
              className={`day ${isEventDay ? "highlight" : ""}`}
              data-testid={`day-${dateStr}`}
            >
              <span>{day}</span>
              {isEventDay && (
                <>
                  <div>Event</div>
                  {dayEvents.map((ev, idx) => (
                    <div key={idx} className="event-title">
                      {ev.title}
                    </div>
                  ))}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarView;