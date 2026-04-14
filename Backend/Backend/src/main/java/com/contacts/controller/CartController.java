package com.contacts.controller;

import com.contacts.dto.*;
import com.contacts.service.CartService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/cart")
public class CartController {
    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping
    public ResponseEntity<CartDto> getCart(Authentication authentication) {
        String userEmail = authentication.getName();
        return ResponseEntity.ok(cartService.getCart(userEmail));
    }

    @PostMapping("/add")
    public ResponseEntity<CartDto> addToCart(Authentication authentication, 
                                              @Valid @RequestBody AddToCartRequest request) {
        String userEmail = authentication.getName();
        return ResponseEntity.ok(cartService.addToCart(userEmail, request));
    }

    @PutMapping("/update/{cartItemId}")
    public ResponseEntity<CartDto> updateCartItem(Authentication authentication,
                                                   @PathVariable Long cartItemId,
                                                   @Valid @RequestBody UpdateCartItemRequest request) {
        String userEmail = authentication.getName();
        return ResponseEntity.ok(cartService.updateCartItem(userEmail, cartItemId, request));
    }

    @DeleteMapping("/remove/{cartItemId}")
    public ResponseEntity<Void> removeCartItem(Authentication authentication,
                                                @PathVariable Long cartItemId) {
        String userEmail = authentication.getName();
        cartService.removeCartItem(userEmail, cartItemId);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/clear")
    public ResponseEntity<Void> clearCart(Authentication authentication) {
        String userEmail = authentication.getName();
        cartService.clearCart(userEmail);
        return ResponseEntity.noContent().build();
    }
}
