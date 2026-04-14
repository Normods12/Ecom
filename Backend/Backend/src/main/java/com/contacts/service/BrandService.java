package com.contacts.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

import com.contacts.dto.BrandDto;
import com.contacts.entity.Brand;
import com.contacts.exception.ResourceNotFoundException;
import com.contacts.repository.BrandRepository;

@Service
@Transactional
public class BrandService {
    private final BrandRepository repo;
    
    public BrandService(BrandRepository repo) {
        this.repo = repo;
    }

    public BrandDto create(BrandDto dto) {
        Brand brand = new Brand();
        brand.setName(dto.getName());
        brand.setLogoUrl(dto.getLogoUrl());
        Brand saved = repo.save(brand);
        dto.setId(saved.getId());
        return dto;
    }

    public List<BrandDto> getAll() {
        return repo.findAll().stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public BrandDto getById(Long id) {
        Brand brand = repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Brand not found with id: " + id));
        return toDto(brand);
    }

    public BrandDto update(Long id, BrandDto dto) {
        Brand brand = repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Brand not found with id: " + id));
        brand.setName(dto.getName());
        brand.setLogoUrl(dto.getLogoUrl());
        repo.save(brand);
        return toDto(brand);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }

    private BrandDto toDto(Brand brand) {
        return new BrandDto(brand.getId(), brand.getName(), brand.getLogoUrl());
    }
}
