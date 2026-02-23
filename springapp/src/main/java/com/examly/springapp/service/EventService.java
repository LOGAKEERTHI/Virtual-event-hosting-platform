package com.examly.springapp.service;

import java.util.HashSet;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Event;
import com.examly.springapp.repository.EventRepository;

@Service
public class EventService {
    @Autowired
    private EventRepository eventRepository;

    public Event createEvent(Event event) {
        return eventRepository.save(event);
    }

    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }
     
    public Event updateEvent(Long id, Event eventDetails) {
    Event event = eventRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Event not found with ID " + id));

    // Update only non-null fields (safe update)
    if (eventDetails.getTitle() != null) event.setTitle(eventDetails.getTitle());
    if (eventDetails.getDescription() != null) event.setDescription(eventDetails.getDescription());
    if (eventDetails.getDateTime() != null) event.setDateTime(eventDetails.getDateTime());
    if (eventDetails.getOrganizerName() != null) event.setOrganizerName(eventDetails.getOrganizerName());
    if (eventDetails.getEventLink() != null) event.setEventLink(eventDetails.getEventLink());

    return eventRepository.save(event);
    }

    public Event rsvpToEvent(Long id, String attendee) {
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Event not found with ID " + id));

        if (event.getAttendees() == null) {
            event.setAttendees(new HashSet<>());
        }

        if (!event.getAttendees().contains(attendee)) {
            event.getAttendees().add(attendee);
            return eventRepository.save(event);
        } else {
            return event; // already RSVP'd
        }
    }

    public void deleteEvent(Long id) {
        eventRepository.deleteById(id);
    }

    // ✅ New pagination + filtering + sorting
    public Page<Event> getEventsPaginated(String keyword, int page, int size, String sortBy, String direction) {
        Sort sort = direction.equalsIgnoreCase("asc") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);

        List<Event> allEvents = eventRepository.findAll();

        if (keyword != null && !keyword.isEmpty()) {
            allEvents = allEvents.stream()
                    .filter(e ->
                            (e.getTitle() != null && e.getTitle().toLowerCase().contains(keyword.toLowerCase())) ||
                            (e.getDescription() != null && e.getDescription().toLowerCase().contains(keyword.toLowerCase())) ||
                            (e.getOrganizerName() != null && e.getOrganizerName().toLowerCase().contains(keyword.toLowerCase()))
                    )
                    .collect(Collectors.toList());
        }


        int start = Math.min(page * size, allEvents.size());
        int end = Math.min(start + size, allEvents.size());
        List<Event> paginated = allEvents.subList(start, end);

        return new PageImpl<>(paginated, pageable, allEvents.size());
    }
}

      