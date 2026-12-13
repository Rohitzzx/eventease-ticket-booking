package com.eventease.service;

import java.util.List;
import com.eventease.dto.EventRequest;
import com.eventease.entity.Event;

public interface EventService {

    Event createEvent(EventRequest request);

    List<Event> getAllEvents();

    Event getEventById(Long id);

    Event updateEvent(Long id, EventRequest request);

    void deleteEvent(Long id);
    
    List<Event> searchEvents(String title, String location);
}