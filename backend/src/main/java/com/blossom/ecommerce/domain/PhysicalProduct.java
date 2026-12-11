package com.blossom.ecommerce.domain;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "physical_products")
@Getter
@Setter
@NoArgsConstructor
public class PhysicalProduct extends Product {
    private Double weightKg;
    private String dimensions;
}
