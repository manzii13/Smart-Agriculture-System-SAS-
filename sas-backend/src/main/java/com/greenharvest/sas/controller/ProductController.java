package com.greenharvest.sas.controller;

import com.greenharvest.sas.dto.Dtos.ProductRequest;
import com.greenharvest.sas.model.Product;
import com.greenharvest.sas.service.ProductService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {
    private final ProductService service;

    @GetMapping public List<Product> all() { return service.all(); }
    @GetMapping("/{id}") public Product one(@PathVariable Long id) { return service.byId(id); }

    @PostMapping("/admin")
    public Product create(@Valid @RequestBody ProductRequest r) { return service.create(r); }

    @PutMapping("/admin/{id}")
    public Product update(@PathVariable Long id, @Valid @RequestBody ProductRequest r) { return service.update(id, r); }

    @DeleteMapping("/admin/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
