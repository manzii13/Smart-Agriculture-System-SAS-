package com.greenharvest.sas.service;

import com.greenharvest.sas.dto.Dtos.ProductRequest;
import com.greenharvest.sas.model.Product;
import com.greenharvest.sas.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {
    private final ProductRepository repo;

    public List<Product> all() { return repo.findAll(); }
    public Product byId(Long id) { return repo.findById(id).orElseThrow(); }

    public Product create(ProductRequest r) {
        return repo.save(Product.builder()
                .name(r.getName()).category(r.getCategory()).price(r.getPrice())
                .unit(r.getUnit()).stock(r.getStock()).description(r.getDescription())
                .imageUrl(r.getImageUrl()).build());
    }

    public Product update(Long id, ProductRequest r) {
        Product p = byId(id);
        p.setName(r.getName()); p.setCategory(r.getCategory()); p.setPrice(r.getPrice());
        p.setUnit(r.getUnit()); p.setStock(r.getStock());
        p.setDescription(r.getDescription()); p.setImageUrl(r.getImageUrl());
        return repo.save(p);
    }

    public void delete(Long id) { repo.deleteById(id); }
}
