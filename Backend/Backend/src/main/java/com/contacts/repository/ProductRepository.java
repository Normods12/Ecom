package com.contacts.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.contacts.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {
}
