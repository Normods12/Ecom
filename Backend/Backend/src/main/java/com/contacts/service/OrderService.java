package com.contacts.service;

import com.contacts.dto.*;
import com.contacts.entity.*;
import com.contacts.exception.*;
import com.contacts.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional
public class OrderService {
    private final OrderRepository orderRepo;
    private final OrderItemRepository orderItemRepo;
    private final CartRepository cartRepo;
    private final CartItemRepository cartItemRepo;
    private final ProductRepository productRepo;
    private final UserRepo userRepo;

    public OrderService(OrderRepository orderRepo, OrderItemRepository orderItemRepo,
                        CartRepository cartRepo, CartItemRepository cartItemRepo,
                        ProductRepository productRepo, UserRepo userRepo) {
        this.orderRepo = orderRepo;
        this.orderItemRepo = orderItemRepo;
        this.cartRepo = cartRepo;
        this.cartItemRepo = cartItemRepo;
        this.productRepo = productRepo;
        this.userRepo = userRepo;
    }

    public OrderDto placeOrder(String userEmail) {
        Users user = userRepo.findByEmail(userEmail);
        Cart cart = cartRepo.findByUserId(user.getId());

        if (cart == null || cart.getItems() == null || cart.getItems().isEmpty()) {
            throw new ResourceNotFoundException("Cart is empty");
        }

        List<String> outOfStockItems = new ArrayList<>();
        for (CartItem cartItem : cart.getItems()) {
            Product product = cartItem.getProduct();
            if (product.getStockQuantity() < cartItem.getQuantity()) {
                outOfStockItems.add(product.getName() + " (available: " + product.getStockQuantity() + ")");
            }
        }

        if (!outOfStockItems.isEmpty()) {
            throw new OutOfStockException("Out of stock: " + String.join(", ", outOfStockItems));
        }

        Order order = new Order();
        order.setUser(user);
        order.setStatus(OrderStatus.PENDING);
        order.setCreatedAt(LocalDateTime.now());

        double totalAmount = 0;
        Set<OrderItem> orderItems = new HashSet<>();

        for (CartItem cartItem : cart.getItems()) {
            Product product = cartItem.getProduct();

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setProduct(product);
            orderItem.setQuantity(cartItem.getQuantity());
            orderItem.setPriceAtPurchase(product.getPrice());
            orderItems.add(orderItem);

            totalAmount += product.getPrice() * cartItem.getQuantity();

            product.setStockQuantity(product.getStockQuantity() - cartItem.getQuantity());
            productRepo.save(product);
        }

        order.setItems(orderItems);
        order.setTotalAmount(totalAmount);

        Order savedOrder = orderRepo.save(order);

        cartItemRepo.deleteAll(cart.getItems());
        cart.getItems().clear();
        cartRepo.save(cart);

        return toDto(savedOrder);
    }

    public List<OrderDto> getUserOrders(String userEmail) {
        Users user = userRepo.findByEmail(userEmail);
        List<Order> orders = orderRepo.findByUserIdOrderByCreatedAtDesc(user.getId());
        return orders.stream().map(this::toDto).collect(Collectors.toList());
    }

    public OrderDto getOrderById(String userEmail, Long orderId) {
        Users user = userRepo.findByEmail(userEmail);
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + orderId));

        if (!order.getUser().getId().equals(user.getId())) {
            throw new UnauthorizedResourceAccessException("Order does not belong to you");
        }

        return toDto(order);
    }

    public List<OrderDto> getAllOrders() {
        return orderRepo.findAll().stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public OrderDto updateOrderStatus(Long orderId, String statusStr) {
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + orderId));

        OrderStatus newStatus;
        try {
            newStatus = OrderStatus.valueOf(statusStr.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Invalid status: " + statusStr + ". Valid values: PENDING, CONFIRMED, SHIPPED, DELIVERED, CANCELLED");
        }

        order.setStatus(newStatus);
        Order saved = orderRepo.save(order);
        return toDto(saved);
    }

    private OrderDto toDto(Order order) {
        List<OrderItemDto> itemDtos = order.getItems().stream()
                .map(this::toOrderItemDto)
                .collect(Collectors.toList());

        return new OrderDto(
                order.getId(),
                order.getUser().getId(),
                order.getStatus(),
                order.getTotalAmount(),
                order.getCreatedAt(),
                itemDtos
        );
    }

    private OrderItemDto toOrderItemDto(OrderItem item) {
        Product p = item.getProduct();
        return new OrderItemDto(
                item.getId(),
                p.getId(),
                p.getName(),
                p.getImageUrl(),
                item.getQuantity(),
                item.getPriceAtPurchase(),
                item.getPriceAtPurchase() * item.getQuantity()
        );
    }
}
