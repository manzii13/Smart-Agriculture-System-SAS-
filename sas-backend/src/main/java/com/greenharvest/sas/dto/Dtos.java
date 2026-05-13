package com.greenharvest.sas.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

public class Dtos {

    @Data public static class RegisterRequest {
        @Email @NotBlank private String email;
        @NotBlank private String password;
        private String fullName;
        private String phone;
    }

    @Data public static class LoginRequest {
        @Email @NotBlank private String email;
        @NotBlank private String password;
    }

    @Data public static class AuthResponse {
        private String token;
        private String email;
        private List<String> roles;
        public AuthResponse(String t, String e, List<String> r) { token=t; email=e; roles=r; }
    }

    @Data public static class OrderItemRequest {
        private Long productId;
        private Integer quantity;
    }

    @Data public static class OrderRequest {
        @NotBlank private String customerName;
        @NotBlank private String phone;
        @NotBlank private String address;
        private List<OrderItemRequest> items;
    }

    @Data public static class StatusUpdate {
        @NotBlank private String status;
    }

    @Data public static class ProductRequest {
        @NotBlank private String name;
        private String category;
        private BigDecimal price;
        private String unit;
        private Integer stock;
        private String description;
        private String imageUrl;
    }
}
