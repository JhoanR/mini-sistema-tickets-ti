package com.taller.tickets.controller;

import com.taller.tickets.model.Ticket;
import com.taller.tickets.service.TicketService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/tickets")
public class TicketController {
    private final TicketService ticketService;

    public TicketController(TicketService ticketService){
        this.ticketService = ticketService;
    }

    @GetMapping
    public List<Ticket> listarTickets(){
        return ticketService.listarTickets();
    }

    @PostMapping
    public ResponseEntity<Ticket> registrarTicket(@RequestBody Ticket ticket){
        Ticket nuevoTicket = ticketService.registrarTicket(ticket);
        return new ResponseEntity<>(nuevoTicket, HttpStatus.CREATED);
    }
}
