
package com.eventease.serviceImpl;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.eventease.dto.BookingRequest;
import com.eventease.dto.BookingResponse;
import com.eventease.entity.Booking;
import com.eventease.entity.Event;
import com.eventease.entity.User;
import com.eventease.exception.BusinessException;
import com.eventease.exception.ResourceNotFoundException;
import com.eventease.repository.BookingRepository;
import com.eventease.repository.EventRepository;
import com.eventease.repository.UserRepository;
import com.eventease.service.BookingService;

@Service
public class BookingServiceImpl implements BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private UserRepository userRepository;

    private User getLoggedInUser() {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));
    }

    private BookingResponse convertToResponse(Booking booking) {

        return new BookingResponse(
                booking.getId(),
                booking.getEvent().getId(),
                booking.getEvent().getTitle(),
                booking.getTicketCount(),
                booking.getTotalPrice(),
                booking.getBookingDate(),
                booking.getStatus()
        );
    }

    @Override
    @Transactional
    public BookingResponse bookTicket(BookingRequest request) {

        User user = getLoggedInUser();

        Event event = eventRepository.findByIdForUpdate(request.getEventId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Event not found"));

        if (!event.getEventDate().isAfter(LocalDateTime.now())) {
            throw new BusinessException("Cannot book past events");
        }

        if (request.getTicketCount() > event.getAvailableSeats()) {
            throw new BusinessException("Not enough seats available");
        }

        double totalPrice =
                event.getTicketPrice() * request.getTicketCount();

        event.setAvailableSeats(
                event.getAvailableSeats() - request.getTicketCount());

        eventRepository.save(event);

        Booking booking = new Booking();

        booking.setUser(user);
        booking.setEvent(event);
        booking.setTicketCount(request.getTicketCount());
        booking.setTotalPrice(totalPrice);
        booking.setBookingDate(LocalDateTime.now());
        booking.setStatus("BOOKED");

        return convertToResponse(bookingRepository.save(booking));
    }

    @Override
    public List<BookingResponse> getMyBookings() {

        User user = getLoggedInUser();

        return bookingRepository.findByUserId(user.getId())
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    @Override
    @Transactional
    public BookingResponse cancelBooking(Long bookingId) {

        User user = getLoggedInUser();

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Booking not found"));

        if (!booking.getUser().getId().equals(user.getId())) {
            throw new BusinessException(
                    "You cannot cancel this booking");
        }

        if (!booking.getStatus().equals("BOOKED")) {
            throw new BusinessException("Booking already cancelled");
        }

        Event event = eventRepository.findByIdForUpdate(
                booking.getEvent().getId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Event not found"));

        if (!LocalDateTime.now().isBefore(event.getEventDate())) {
            throw new BusinessException("Event has already started");
        }

        event.setAvailableSeats(
                event.getAvailableSeats() + booking.getTicketCount());

        booking.setStatus("CANCELLED");

        eventRepository.save(event);

        return convertToResponse(bookingRepository.save(booking));
    }
}
