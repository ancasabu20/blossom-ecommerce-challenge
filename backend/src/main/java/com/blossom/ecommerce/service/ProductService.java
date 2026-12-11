package com.blossom.ecommerce.service;

import com.blossom.ecommerce.domain.DigitalProduct;
import com.blossom.ecommerce.domain.PhysicalProduct;
import com.blossom.ecommerce.domain.Product;
import com.blossom.ecommerce.dto.ProductRequest;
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

    @Transactional
    public ProductResponse create(ProductRequest req) {
        Product product;
        if ("DIGITAL".equalsIgnoreCase(req.productType())) {
            DigitalProduct digital = new DigitalProduct();
            digital.setDownloadUrl(req.downloadUrl() != null ? req.downloadUrl() : "https://cdn.blossom.example/download");
            digital.setLicenseType(req.licenseType() != null ? req.licenseType() : "Standard License");
            product = digital;
        } else {
            PhysicalProduct physical = new PhysicalProduct();
            physical.setWeightKg(req.weightKg() != null ? req.weightKg() : 1.0);
            physical.setDimensions(req.dimensions() != null ? req.dimensions() : "20 x 15 x 10 cm");
            product = physical;
        }
        applyCommonFields(product, req);
        return toResponse(productRepository.save(product));
    }

    @Transactional
    public ProductResponse update(Long id, ProductRequest req) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Product not found with id: " + id));
        applyCommonFields(product, req);
        if (product instanceof PhysicalProduct physical) {
            if (req.weightKg() != null) physical.setWeightKg(req.weightKg());
            if (req.dimensions() != null) physical.setDimensions(req.dimensions());
        } else if (product instanceof DigitalProduct digital) {
            if (req.downloadUrl() != null) digital.setDownloadUrl(req.downloadUrl());
            if (req.licenseType() != null) digital.setLicenseType(req.licenseType());
        }
        return toResponse(productRepository.save(product));
    }

    @Transactional
    public void delete(Long id) {
        if (!productRepository.existsById(id)) {
            throw new EntityNotFoundException("Product not found with id: " + id);
        }
        productRepository.deleteById(id);
    }

    private void applyCommonFields(Product product, ProductRequest req) {
        product.setName(req.name().trim());
        product.setDescription(req.description().trim());
        product.setCategory(req.category().trim());
        product.setPrice(req.price());
        product.setStock(req.stock());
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
