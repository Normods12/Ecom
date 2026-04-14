package com.contacts.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.contacts.entity.Category;

public interface CategoryRepository extends JpaRepository<Category, Long> {
}
