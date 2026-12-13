package com.eventease.dto;

import java.time.LocalDateTime;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class EventRequest {

    @NotBlank
    private String title;

    private String description;

    @NotBlank
    private String location;

    @NotNull
    @Future
    private LocalDateTime eventDate;

    @NotNull
    @Min(1)
    private Integer totalSeats;

    @NotNull
    @DecimalMin("0.0")
    private Double ticketPrice;

    @NotBlank
    private String eventCode;
}