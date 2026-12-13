package com.eventease.serviceImpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.eventease.dto.EventRequest;
import com.eventease.entity.Event;
import com.eventease.repository.EventRepository;
import com.eventease.service.EventService;

@Service
public class EventServiceImpl implements EventService {

    @Autowired
    private EventRepository eventRepository;

    @Override
    public Event createEvent(EventRequest request) {

        if (eventRepository.existsByEventCode(request.getEventCode())) {
            throw new RuntimeException("Event code already exists");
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
                .orElseThrow(() -> new RuntimeException("Event not found"));
    }

    @Override
    public Event updateEvent(Long id, EventRequest request) {

        Event event = getEventById(id);

        if (!event.getEventCode().equals(request.getEventCode())
                && eventRepository.existsByEventCode(request.getEventCode())) {
            throw new RuntimeException("Event code already exists");
        }

        event.setTitle(request.getTitle());
        event.setDescription(request.getDescription());
        event.setLocation(request.getLocation());
        event.setEventDate(request.getEventDate());
        event.setTotalSeats(request.getTotalSeats());
        event.setTicketPrice(request.getTicketPrice());
        event.setEventCode(request.getEventCode());

        return eventRepository.save(event);
    }

    @Override
    public void deleteEvent(Long id) {
        Event event = getEventById(id);
        eventRepository.delete(event);
    }
}