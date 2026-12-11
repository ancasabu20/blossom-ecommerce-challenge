package com.blossom.ecommerce.config;

import com.blossom.ecommerce.domain.DigitalProduct;
import com.blossom.ecommerce.domain.PhysicalProduct;
import com.blossom.ecommerce.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Component
@RequiredArgsConstructor
public class CatalogSeeder implements CommandLineRunner {

    private final ProductRepository productRepository;

    @Override
    public void run(String... args) {
        if (productRepository.count() > 0) {
            return;
        }

        PhysicalProduct keyboard = new PhysicalProduct();
        keyboard.setName("Blossom Mechanical Keyboard K8");
        keyboard.setDescription("Compact 75% wireless mechanical keyboard with tactile switches.");
        keyboard.setCategory("Electronics");
        keyboard.setPrice(new BigDecimal("119.99"));
        keyboard.setStock(25);
        keyboard.setWeightKg(0.85);
        keyboard.setDimensions("31.5 x 12.6 x 3.8 cm");

        PhysicalProduct monitorArm = new PhysicalProduct();
        monitorArm.setName("Ergonomic Aluminum Monitor Stand");
        monitorArm.setDescription("Heavy-duty articulating desk mount for monitors up to 34 inches.");
        monitorArm.setCategory("Office");
        monitorArm.setPrice(new BigDecimal("84.50"));
        monitorArm.setStock(15);
        monitorArm.setWeightKg(3.2);
        monitorArm.setDimensions("45.0 x 28.0 x 14.0 cm");

        DigitalProduct uiKit = new DigitalProduct();
        uiKit.setName("Blossom Design System & React UI Kit");
        uiKit.setDescription("Complete Figma tokens and accessible React component library.");
        uiKit.setCategory("Software");
        uiKit.setPrice(new BigDecimal("49.00"));
        uiKit.setStock(500);
        uiKit.setDownloadUrl("https://cdn.blossom.example/downloads/ui-kit-v2.zip");
        uiKit.setLicenseType("Commercial Single-Seat");

        DigitalProduct ebook = new DigitalProduct();
        ebook.setName("Modern Java & Cloud Architecture Guide");
        ebook.setDescription("Practical handbook covering Spring Boot 3, JWT security, and PostgreSQL.");
        ebook.setCategory("Books");
        ebook.setPrice(new BigDecimal("29.90"));
        ebook.setStock(300);
        ebook.setDownloadUrl("https://cdn.blossom.example/downloads/java-cloud-guide.pdf");
        ebook.setLicenseType("Personal DRM-Free");

        productRepository.saveAll(List.of(keyboard, monitorArm, uiKit, ebook));
    }
}
