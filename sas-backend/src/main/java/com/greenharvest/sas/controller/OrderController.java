package com.greenharvest.sas.controller;

import com.greenharvest.sas.dto.Dtos.*;
import com.greenharvest.sas.model.Order;
import com.greenharvest.sas.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {
    private final OrderService service;

    @PostMapping
    public Order place(@Valid @RequestBody OrderRequest req, Authentication auth) {
        String email = auth != null ? auth.getName() : null;
        return service.place(email, req);
    }

    @GetMapping("/mine")
    public List<Order> mine(Authentication auth) { return service.mine(auth.getName()); }

    @GetMapping("/admin")
    public List<Order> all() { return service.all(); }

    @PutMapping("/admin/{id}/status")
    public Order updateStatus(@PathVariable Long id, @Valid @RequestBody StatusUpdate s) {
        return service.updateStatus(id, s.getStatus());
    }
}
