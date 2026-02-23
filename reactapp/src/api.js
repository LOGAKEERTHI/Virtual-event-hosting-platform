// File: src/api.js

// Load from localStorage on startup
let eventDB = JSON.parse(localStorage.getItem("eventDB")) || [];
let userDB = JSON.parse(localStorage.getItem("userDB")) || [];
let notificationDB = JSON.parse(localStorage.getItem("notificationDB")) || [];
let feedbackDB = JSON.parse(localStorage.getItem("feedbackDB")) || [];

// Save helpers
const saveDB = () => {
  localStorage.setItem("eventDB", JSON.stringify(eventDB));
  localStorage.setItem("userDB", JSON.stringify(userDB));
};
const saveNotifications = () => localStorage.setItem("notificationDB", JSON.stringify(notificationDB));
const saveFeedback = () => localStorage.setItem("feedbackDB", JSON.stringify(feedbackDB));

// ================= Events =================
export const getEvents = async () => ({ data: eventDB });

export const createEvent = async (event) => {
  const id = `${Date.now()}`;
  const fullEvent = { ...event, id, attendees: event.attendees || [] };
  eventDB.push(fullEvent);
  saveDB();
  return { data: fullEvent };
};

export const updateEvent = async (eventId, updatedData) => {
  const event = eventDB.find(e => e.id === eventId);
  if (!event) throw new Error("Event not found");

  Object.assign(event, updatedData);
  saveDB();

  // Notify attendees about update
  if (event.attendees.length > 0) {
    event.attendees.forEach(name => {
      const user = userDB.find(u => u.name === name || u.email === name);
      if (user) {
        addNotification({
          userId: user.id,
          message: `Event "${event.title}" has been updated!`
        });
      }
    });
  }

  return { data: event };
};


export const rsvpToEvent = async (eventId, name, userId) => {
  const event = eventDB.find(e => e.id === eventId);
  if (!event) throw new Error("Event not found");

  event.attendees = event.attendees || [];
  if (!event.attendees.includes(name)) event.attendees.push(name);
  saveDB();

  // Notify organizer about RSVP
  const organizer = userDB.find(u => u.name === event.organizerName || u.email === event.organizerName);
  if (organizer) {
    addNotification({
      userId: organizer.id,
      message: `${name} has RSVP'd to your event "${event.title}".`
    });
  }

  return { success: true };
};

// ================= Users =================
export const registerUser = async (user) => {
  const email = user.email.trim().toLowerCase();
  if (userDB.find(u => u.email === email)) throw new Error("User already exists");

  const newUser = { id: `${Date.now()}`, ...user, email };
  userDB.push(newUser);
  saveDB();
  return { data: newUser };
};

export const loginUser = async ({ email, password }) => {
  const cleanEmail = email.trim().toLowerCase();
  const user = userDB.find(u => u.email === cleanEmail);
  if (!user || user.password !== password) throw new Error("Invalid credentials");
  return { data: user };
};

// ================= Notifications =================
export const getNotifications = async (userId) => {
  const notifications = notificationDB.filter(n => n.userId === userId);
  return { data: notifications };
};

export const addNotification = async (notification) => {
  const id = `${Date.now()}`;
  const fullNotification = { id, read: false, ...notification };
  notificationDB.push(fullNotification);
  saveNotifications();
  return { data: fullNotification };
};

export const markNotificationRead = async (notificationId) => {
  const notif = notificationDB.find(n => n.id === notificationId);
  if (notif) notif.read = true;
  saveNotifications();
  return { success: true };
};

// ================= Feedback =================
export const addFeedback = async (feedback) => {
  const id = `${Date.now()}`;
  const fullFeedback = { id, ...feedback };
  feedbackDB.push(fullFeedback);
  saveFeedback();
  return { data: fullFeedback };
};

export const getFeedback = async (eventId) => {
  const feedbacks = feedbackDB.filter(f => f.eventId === eventId);
  return { data: feedbacks };
};
setInterval(() => {
  const now = new Date().getTime();
  eventDB.forEach((event) => {
    const eventTime = new Date(event.dateTime).getTime();
    const oneHourBefore = eventTime - 60 * 60 * 1000;
    if (
      event.attendees &&
      event.attendees.length > 0 &&
      oneHourBefore <= now &&
      !event._reminderSent
    ) {
      event.attendees.forEach((name) => {
        const user = userDB.find((u) => u.name === name || u.email === name);
        if (user) {
          addNotification({
            userId: user.id,
            message: `Reminder: Event "${event.title}" starts in 1 hour.`,
          });
        }
      });
      event._reminderSent = true;
      saveDB();
    }
  });
}, 60 * 1000); // check every minute