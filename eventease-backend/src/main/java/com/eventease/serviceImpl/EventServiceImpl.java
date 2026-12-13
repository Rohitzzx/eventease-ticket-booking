
package com.eventease.serviceImpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.eventease.entity.Event;
import com.eventease.exception.BusinessException;
import com.eventease.exception.DuplicateResourceException;
import com.eventease.exception.ResourceNotFoundException;
import com.eventease.repository.EventRepository;
import com.eventease.service.EventService;
import com.eventease.dto.EventRequest;

@Service
public class EventServiceImpl implements EventService {

    @Autowired
    private EventRepository eventRepository;

    @Override
    public Event createEvent(EventRequest request) {

        if (eventRepository.existsByEventCode(request.getEventCode())) {
            throw new DuplicateResourceException(
                    "Event code already exists");
        }

        Event event = new Event();

        event.setTitle(request.getTitle());
        event.setDescription(request.getDescription());
        event.setLocation(request.getLocation());
        event.setEventDate(request.getEventDate());
        event.setTotalSeats(request.getTotalSeats());
        event.setAvailableSeats(request.getTotalSeats());
        event.setTicketPrice(request.getTicketPrice());
        event.setEventCode(request.getEventCode());

        return eventRepository.save(event);
    }

    @Override
    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }

    @Override
    public Event getEventById(Long id) {

        return eventRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Event not found"));
    }

    @Override
    public Event updateEvent(Long id, EventRequest request) {

        Event event = getEventById(id);

        if (!event.getEventCode().equals(request.getEventCode())
                && eventRepository.existsByEventCode(
                        request.getEventCode())) {

            throw new DuplicateResourceException(
                    "Event code already exists");
        }

        int bookedSeats =
                event.getTotalSeats() - event.getAvailableSeats();

        if (request.getTotalSeats() < bookedSeats) {
            throw new BusinessException(
                    "Total seats cannot be less than already booked seats");
        }

        int newAvailableSeats =
                request.getTotalSeats() - bookedSeats;

        event.setTitle(request.getTitle());
        event.setDescription(request.getDescription());
        event.setLocation(request.getLocation());
        event.setEventDate(request.getEventDate());
        event.setTotalSeats(request.getTotalSeats());
        event.setAvailableSeats(newAvailableSeats);
        event.setTicketPrice(request.getTicketPrice());
        event.setEventCode(request.getEventCode());

        return eventRepository.save(event);
    }

    @Override
    public void deleteEvent(Long id) {

        Event event = getEventById(id);

        eventRepository.delete(event);
    }

    @Override
    public List<Event> searchEvents(
            String title, String location) {

        if (title != null && !title.isBlank()) {
            return eventRepository
                    .findByTitleContainingIgnoreCase(title);
        }

        if (location != null && !location.isBlank()) {
            return eventRepository
                    .findByLocationContainingIgnoreCase(location);
        }

        return eventRepository.findAll();
    }
}
