package com.greenharvest.sas.service;

import com.greenharvest.sas.dto.Dtos.OrderRequest;
import com.greenharvest.sas.model.*;
import com.greenharvest.sas.repository.OrderRepository;
import com.greenharvest.sas.repository.ProductRepository;
import com.greenharvest.sas.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderService {
    private final OrderRepository orders;
    private final ProductRepository products;
    private final UserRepository users;

    public Order place(String email, OrderRequest req) {
        User customer = email != null ? users.findByEmail(email).orElse(null) : null;
        Order order = Order.builder()
                .customer(customer)
                .customerName(req.getCustomerName())
                .phone(req.getPhone())
                .address(req.getAddress())
                .status(OrderStatus.PENDING)
                .total(BigDecimal.ZERO)
                .build();

        BigDecimal total = BigDecimal.ZERO;
        for (var i : req.getItems()) {
            Product p = products.findById(i.getProductId()).orElseThrow();
            if (p.getStock() < i.getQuantity())
                throw new IllegalStateException("Insufficient stock for " + p.getName());
            p.setStock(p.getStock() - i.getQuantity());
            products.save(p);
            OrderItem item = OrderItem.builder()
                    .order(order).product(p).quantity(i.getQuantity()).unitPrice(p.getPrice()).build();
            order.getItems().add(item);
            total = total.add(p.getPrice().multiply(BigDecimal.valueOf(i.getQuantity())));
        }
        order.setTotal(total);
        return orders.save(order);
    }

    public List<Order> mine(String email) {
        return users.findByEmail(email)
                .map(u -> orders.findByCustomer_IdOrderByCreatedAtDesc(u.getId()))
                .orElse(List.of());
    }

    public List<Order> all() { return orders.findAllByOrderByCreatedAtDesc(); }

    public Order updateStatus(Long id, String status) {
        Order o = orders.findById(id).orElseThrow();
        o.setStatus(OrderStatus.valueOf(status));
        return orders.save(o);
    }
}
