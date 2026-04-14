package com.contacts.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

import com.contacts.dto.ProductDto;
import com.contacts.entity.Product;
import com.contacts.entity.Category;
import com.contacts.entity.Brand;
import com.contacts.exception.ResourceNotFoundException;
import com.contacts.repository.ProductRepository;
import com.contacts.repository.CategoryRepository;
import com.contacts.repository.BrandRepository;

@Service
@Transactional
public class ProductService {
    private final ProductRepository productRepo;
    private final CategoryRepository categoryRepo;
    private final BrandRepository brandRepo;

    public ProductService(ProductRepository productRepo, CategoryRepository categoryRepo, BrandRepository brandRepo) {
        this.productRepo = productRepo;
        this.categoryRepo = categoryRepo;
        this.brandRepo = brandRepo;
    }

    public ProductDto create(ProductDto dto) {
        Product product = new Product();
        mapDtoToEntity(dto, product);
        Product saved = productRepo.save(product);
        return toDto(saved);
    }

    public List<ProductDto> getAll() {
        return productRepo.findAll().stream().map(this::toDto).collect(Collectors.toList());
    }

    public ProductDto getById(Long id) {
        Product product = productRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        return toDto(product);
    }

    public List<ProductDto> getByCategoryId(Long categoryId) {
        Category cat = categoryRepo.findById(categoryId).orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + categoryId));
        return productRepo.findAll().stream()
                .filter(p -> p.getCategory() != null && p.getCategory().getId().equals(cat.getId()))
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public List<ProductDto> getByBrandId(Long brandId) {
        Brand brand = brandRepo.findById(brandId).orElseThrow(() -> new ResourceNotFoundException("Brand not found with id: " + brandId));
        return productRepo.findAll().stream()
                .filter(p -> p.getBrand() != null && p.getBrand().getId().equals(brand.getId()))
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public ProductDto update(Long id, ProductDto dto) {
        Product product = productRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        mapDtoToEntity(dto, product);
        productRepo.save(product);
        return toDto(product);
    }

    public void delete(Long id) {
        productRepo.deleteById(id);
    }

    private void mapDtoToEntity(ProductDto dto, Product product) {
        product.setName(dto.getName());
        product.setDescription(dto.getDescription());
        product.setPrice(dto.getPrice());
        product.setStockQuantity(dto.getStockQuantity());
        product.setImageUrl(dto.getImageUrl());
        if (dto.getCategoryId() != null) {
            Category cat = categoryRepo.findById(dto.getCategoryId()).orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + dto.getCategoryId()));
            product.setCategory(cat);
        }
        if (dto.getBrandId() != null) {
            Brand br = brandRepo.findById(dto.getBrandId()).orElseThrow(() -> new ResourceNotFoundException("Brand not found with id: " + dto.getBrandId()));
            product.setBrand(br);
        }
    }

    private ProductDto toDto(Product p) {
        return new ProductDto(
                p.getId(),
                p.getName(),
                p.getDescription(),
                p.getPrice(),
                p.getStockQuantity(),
                p.getImageUrl(),
                p.getCategory() != null ? p.getCategory().getId() : null,
                p.getBrand() != null ? p.getBrand().getId() : null
        );
    }
}
