package com.blossom.ecommerce.service;

import com.blossom.ecommerce.domain.DigitalProduct;
import com.blossom.ecommerce.domain.PhysicalProduct;
import com.blossom.ecommerce.domain.Product;
import com.blossom.ecommerce.dto.ProductResponse;
import com.blossom.ecommerce.repository.ProductRepository;
import com.blossom.ecommerce.repository.ProductSpecifications;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ProductService {

    private final ProductRepository productRepository;

    public Page<ProductResponse> searchProducts(String name, String category, BigDecimal minPrice, BigDecimal maxPrice, Pageable pageable) {
        return productRepository
                .findAll(ProductSpecifications.withFilters(name, category, minPrice, maxPrice), pageable)
                .map(this::toResponse);
    }

    public ProductResponse getById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Product not found with id: " + id));
        return toResponse(product);
    }

    private ProductResponse toResponse(Product p) {
        if (p instanceof PhysicalProduct physical) {
            return new ProductResponse(
                    p.getId(), p.getName(), p.getDescription(), p.getCategory(), p.getPrice(), p.getStock(),
                    "PHYSICAL", physical.getWeightKg(), physical.getDimensions(), null, null
            );
        }
        if (p instanceof DigitalProduct digital) {
            return new ProductResponse(
                    p.getId(), p.getName(), p.getDescription(), p.getCategory(), p.getPrice(), p.getStock(),
                    "DIGITAL", null, null, digital.getDownloadUrl(), digital.getLicenseType()
            );
        }
        return new ProductResponse(
                p.getId(), p.getName(), p.getDescription(), p.getCategory(), p.getPrice(), p.getStock(),
                "GENERIC", null, null, null, null
        );
    }
}
