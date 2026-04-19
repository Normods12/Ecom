package com.contacts;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.contacts.entity.Brand;
import com.contacts.entity.Category;
import com.contacts.entity.Product;
import com.contacts.repository.BrandRepository;
import com.contacts.repository.CategoryRepository;
import com.contacts.repository.ProductRepository;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initData(ProductRepository productRepo, CategoryRepository categoryRepo, BrandRepository brandRepo) {
        return args -> {
            if (productRepo.count() > 0) {
                return;
            }

            Category electronics = new Category();
            electronics.setName("Electronics");
            electronics = categoryRepo.save(electronics);

            Category clothing = new Category();
            clothing.setName("Clothing");
            clothing = categoryRepo.save(clothing);

            Category books = new Category();
            books.setName("Books");
            books = categoryRepo.save(books);

            Brand apple = new Brand();
            apple.setName("Apple");
            apple = brandRepo.save(apple);

            Brand samsung = new Brand();
            samsung.setName("Samsung");
            samsung = brandRepo.save(samsung);

            Brand nike = new Brand();
            nike.setName("Nike");
            nike = brandRepo.save(nike);

            Brand sony = new Brand();
            sony.setName("Sony");
            sony = brandRepo.save(sony);

            Product p1 = new Product();
            p1.setName("iPhone 15 Pro");
            p1.setDescription("Latest iPhone with A17 Pro chip");
            p1.setPrice(999.99);
            p1.setStockQuantity(50);
            p1.setImageUrl("https://placehold.co/400x400?text=iPhone+15+Pro");
            p1.setCategory(electronics);
            p1.setBrand(apple);
            productRepo.save(p1);

            Product p2 = new Product();
            p2.setName("Samsung Galaxy S24");
            p2.setDescription("Premium Android smartphone");
            p2.setPrice(899.99);
            p2.setStockQuantity(30);
            p2.setImageUrl("https://placehold.co/400x400?text=Galaxy+S24");
            p2.setCategory(electronics);
            p2.setBrand(samsung);
            productRepo.save(p2);

            Product p3 = new Product();
            p3.setName("Sony WH-1000XM5");
            p3.setDescription("Premium noise cancelling headphones");
            p3.setPrice(349.99);
            p3.setStockQuantity(25);
            p3.setImageUrl("https://placehold.co/400x400?text=Sony+XM5");
            p3.setCategory(electronics);
            p3.setBrand(sony);
            productRepo.save(p3);

            Product p4 = new Product();
            p4.setName("Nike Air Max 90");
            p4.setDescription("Classic sneaker with air cushioning");
            p4.setPrice(129.99);
            p4.setStockQuantity(100);
            p4.setImageUrl("https://placehold.co/400x400?text=Air+Max+90");
            p4.setCategory(clothing);
            p4.setBrand(nike);
            productRepo.save(p4);

            Product p5 = new Product();
            p5.setName("iPad Pro 12.9");
            p5.setDescription("Powerful tablet for professionals");
            p5.setPrice(1099.99);
            p5.setStockQuantity(20);
            p5.setImageUrl("https://placehold.co/400x400?text=iPad+Pro");
            p5.setCategory(electronics);
            p5.setBrand(apple);
            productRepo.save(p5);

            Product p6 = new Product();
            p6.setName("MacBook Air M3");
            p6.setDescription("Lightweight laptop with M3 chip");
            p6.setPrice(1299.99);
            p6.setStockQuantity(15);
            p6.setImageUrl("https://placehold.co/400x400?text=MacBook+Air");
            p6.setCategory(electronics);
            p6.setBrand(apple);
            productRepo.save(p6);

            System.out.println("Sample data initialized successfully!");
        };
    }
}