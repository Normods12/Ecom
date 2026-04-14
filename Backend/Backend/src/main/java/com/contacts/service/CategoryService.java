package com.contacts.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

import com.contacts.dto.CategoryDto;
import com.contacts.entity.Category;
import com.contacts.exception.ResourceNotFoundException;
import com.contacts.repository.CategoryRepository;

@Service
@Transactional
public class CategoryService {
    private final CategoryRepository repo;
    
    public CategoryService(CategoryRepository repo) {
        this.repo = repo;
    }

    public CategoryDto create(CategoryDto dto) {
        Category cat = new Category();
        cat.setName(dto.getName());
        cat.setDescription(dto.getDescription());
        Category saved = repo.save(cat);
        dto.setId(saved.getId());
        return dto;
    }

    public List<CategoryDto> getAll() {
        return repo.findAll().stream().map(this::toDto).collect(Collectors.toList());
    }

    public CategoryDto getById(Long id) {
        Category cat = repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + id));
        return toDto(cat);
    }

    public CategoryDto update(Long id, CategoryDto dto) {
        Category cat = repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + id));
        cat.setName(dto.getName());
        cat.setDescription(dto.getDescription());
        repo.save(cat);
        return toDto(cat);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }

    private CategoryDto toDto(Category cat) {
        return new CategoryDto(cat.getId(), cat.getName(), cat.getDescription());
    }
}
