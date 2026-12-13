package com.eventease.dto;

import java.time.LocalDateTime;
import lombok.Data;
import lombok.AllArgsConstructor;

@Data
@AllArgsConstructor
public class BookingResponse {

    private Long id;
    private Long eventId;
    private String eventTitle;
    private Integer ticketCount;
    private Double totalPrice;
    private LocalDateTime bookingDate;
    private String status;
}