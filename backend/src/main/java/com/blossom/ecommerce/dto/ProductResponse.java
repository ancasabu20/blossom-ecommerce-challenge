package com.blossom.ecommerce.dto;

import java.math.BigDecimal;

public record ProductResponse(
        Long id,
        String name,
        String description,
        String category,
        BigDecimal price,
        Integer stock,
        String productType,
        Double weightKg,
        String dimensions,
        String downloadUrl,
        String licenseType
) {}
