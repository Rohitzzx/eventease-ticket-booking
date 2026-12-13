package com.eventease.service;

import java.util.List;

import com.eventease.dto.BookingRequest;
import com.eventease.dto.BookingResponse;

public interface BookingService {

    BookingResponse bookTicket(BookingRequest request);

    List<BookingResponse> getMyBookings();

    BookingResponse cancelBooking(Long bookingId);
}