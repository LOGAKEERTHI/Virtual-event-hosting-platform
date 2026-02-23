package com.examly.springapp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.Event;
import com.examly.springapp.service.EventService;

@RestController
public class EventController {

    @Autowired
    private EventService eventService;

    // ✅ Create Event
    @PostMapping("/api/events")
    public ResponseEntity<Event> createEvent(@RequestBody Event event) {
        Event created = eventService.createEvent(event);
        return ResponseEntity.ok(created);
    }

    // ✅ Get all events (your original method, untouched → tests will pass)
    @GetMapping("/api/events")
    public ResponseEntity<List<Event>> getAllEvents() {
        return ResponseEntity.ok(eventService.getAllEvents());
    }

    // ✅ RSVP to Event
    @PostMapping("/api/events/{id}/rsvp")
    public ResponseEntity<Event> rsvpToEvent(@PathVariable Long id, @RequestParam String attendee) {
        Event updatedEvent = eventService.rsvpToEvent(id, attendee);
        return ResponseEntity.ok(updatedEvent);
    }

    // ✅ Delete Event
    @DeleteMapping("/api/events/{id}")
    public ResponseEntity<String> deleteEvent(@PathVariable Long id) {
        eventService.deleteEvent(id);
        return ResponseEntity.ok("Event deleted successfully");
    }

    // ✅ Update Event (new PutMapping)
    @PutMapping("/api/events/{id}")
    public ResponseEntity<Event> updateEvent(@PathVariable Long id, @RequestBody Event eventDetails) {
        Event updatedEvent = eventService.updateEvent(id, eventDetails);
        return ResponseEntity.ok(updatedEvent);
    }

    // ✅ New: Paginated + filter + sort search
    @GetMapping("/api/events/search")
    public ResponseEntity<Page<Event>> getEventsPaginated(
            @RequestParam(required = false) String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String direction
    ) {
        return ResponseEntity.ok(eventService.getEventsPaginated(keyword, page, size, sortBy, direction));
    }
}
