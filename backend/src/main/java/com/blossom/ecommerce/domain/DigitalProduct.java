package com.blossom.ecommerce.domain;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "digital_products")
@Getter
@Setter
@NoArgsConstructor
public class DigitalProduct extends Product {
    private String downloadUrl;
    private String licenseType;
}
