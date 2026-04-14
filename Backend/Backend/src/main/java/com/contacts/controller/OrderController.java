package com.contacts.controller;

import com.contacts.dto.*;
import com.contacts.service.OrderService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/v1")
public class OrderController {
    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping("/orders/place")
    public ResponseEntity<OrderDto> placeOrder(Authentication authentication) {
        String userEmail = authentication.getName();
        return ResponseEntity.status(201).body(orderService.placeOrder(userEmail));
    }

    @GetMapping("/orders")
    public ResponseEntity<List<OrderDto>> getUserOrders(Authentication authentication) {
        String userEmail = authentication.getName();
        return ResponseEntity.ok(orderService.getUserOrders(userEmail));
    }

    @GetMapping("/orders/{id}")
    public ResponseEntity<OrderDto> getOrderById(Authentication authentication, @PathVariable Long id) {
        String userEmail = authentication.getName();
        return ResponseEntity.ok(orderService.getOrderById(userEmail, id));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/admin/orders")
    public ResponseEntity<List<OrderDto>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/admin/orders/{id}/status")
    public ResponseEntity<OrderDto> updateOrderStatus(@PathVariable Long id, 
                                                     @Valid @RequestBody UpdateOrderStatusRequest request) {
        return ResponseEntity.ok(orderService.updateOrderStatus(id, request.getStatus()));
    }
}
