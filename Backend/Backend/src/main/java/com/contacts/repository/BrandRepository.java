package com.contacts.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.contacts.entity.Brand;

public interface BrandRepository extends JpaRepository<Brand, Long> {
}
