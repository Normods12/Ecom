package com.contacts.service;

import com.contacts.dto.*;
import com.contacts.entity.*;
import com.contacts.exception.*;
import com.contacts.repository.*;
import org.hibernate.Hibernate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional
public class CartService {
    private final CartRepository cartRepo;
    private final CartItemRepository cartItemRepo;
    private final ProductRepository productRepo;
    private final UserRepo userRepo;

    public CartService(CartRepository cartRepo, CartItemRepository cartItemRepo, 
                       ProductRepository productRepo, UserRepo userRepo) {
        this.cartRepo = cartRepo;
        this.cartItemRepo = cartItemRepo;
        this.productRepo = productRepo;
        this.userRepo = userRepo;
    }

    public CartDto getCart(String userEmail) {
        Users user = userRepo.findByEmail(userEmail);
        Cart cart = getOrCreateCart(user);
        return toDto(cart);
    }

    public CartDto addToCart(String userEmail, AddToCartRequest request) {
        Users user = userRepo.findByEmail(userEmail);
        Cart cart = cartRepo.findByUserIdWithItems(user.getId());

        if (cart == null) {
            cart = new Cart();
            cart.setUser(user);
            cart.setItems(new HashSet<>());
            cart = cartRepo.save(cart);
        }

        Product product = productRepo.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + request.getProductId()));

        if (product.getStockQuantity() < request.getQuantity()) {
            throw new OutOfStockException("Product '" + product.getName() + "' has only " + 
                    product.getStockQuantity() + " items in stock");
        }

        Optional<CartItem> existingItem = cartItemRepo.findByCartIdAndProductId(cart.getId(), request.getProductId());

        Long cartId = cart.getId();
        if (existingItem.isPresent()) {
            CartItem item = existingItem.get();
            int newQuantity = item.getQuantity() + request.getQuantity();
            if (product.getStockQuantity() < newQuantity) {
                throw new OutOfStockException("Product '" + product.getName() + "' has only " + 
                        product.getStockQuantity() + " items in stock");
            }
            item.setQuantity(newQuantity);
            cartItemRepo.save(item);
        } else {
            CartItem newItem = new CartItem();
            newItem.setCart(cart);
            newItem.setProduct(product);
            newItem.setQuantity(request.getQuantity());
            cartItemRepo.save(newItem);
        }

        Cart freshCart = cartRepo.findByUserIdWithItems(user.getId());
        return toDto(freshCart);
    }

    public CartDto updateCartItem(String userEmail, Long cartItemId, UpdateCartItemRequest request) {
        Users user = userRepo.findByEmail(userEmail);
        Cart cart = getOrCreateCart(user);

        CartItem item = cartItemRepo.findById(cartItemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found with id: " + cartItemId));

        if (!item.getCart().getId().equals(cart.getId())) {
            throw new UnauthorizedResourceAccessException("Cart item does not belong to your cart");
        }

        if (item.getProduct().getStockQuantity() < request.getQuantity()) {
            throw new OutOfStockException("Product '" + item.getProduct().getName() + "' has only " + 
                    item.getProduct().getStockQuantity() + " items in stock");
        }

        item.setQuantity(request.getQuantity());
        cartItemRepo.save(item);

        return toDto(cart);
    }

    public void removeCartItem(String userEmail, Long cartItemId) {
        Users user = userRepo.findByEmail(userEmail);
        Cart cart = getOrCreateCart(user);

        CartItem item = cartItemRepo.findById(cartItemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found with id: " + cartItemId));

        if (!item.getCart().getId().equals(cart.getId())) {
            throw new UnauthorizedResourceAccessException("Cart item does not belong to your cart");
        }

        cartItemRepo.delete(item);
    }

    public void clearCart(String userEmail) {
        Users user = userRepo.findByEmail(userEmail);
        Cart cart = getOrCreateCart(user);
        cart.getItems().clear();
        cartRepo.save(cart);
    }

    private Cart getOrCreateCart(Users user) {
        Cart cart = cartRepo.findByUserIdWithItems(user.getId());
        if (cart == null) {
            cart = new Cart();
            cart.setUser(user);
            cart.setItems(new HashSet<>());
            cart = cartRepo.save(cart);
        }
        return cart;
    }

    private CartDto toDto(Cart cart) {
        if (cart.getItems() == null || cart.getItems().isEmpty()) {
            return new CartDto(cart.getId(), cart.getUser().getId(), new ArrayList<>(), 0.0);
        }
        
        List<CartItemDto> itemDtos = new ArrayList<>();
        for (CartItem item : cart.getItems()) {
            itemDtos.add(toCartItemDto(item));
        }

        double total = itemDtos.stream()
                .mapToDouble(CartItemDto::getSubtotal)
                .sum();

        return new CartDto(cart.getId(), cart.getUser().getId(), itemDtos, total);
    }

    private CartItemDto toCartItemDto(CartItem item) {
        Product p = item.getProduct();
        return new CartItemDto(
                item.getId(),
                p.getId(),
                p.getName(),
                p.getImageUrl(),
                p.getPrice(),
                item.getQuantity(),
                p.getPrice() * item.getQuantity()
        );
    }
}
