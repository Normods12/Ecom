package com.contacts.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import java.util.List;

import com.contacts.dto.BrandDto;
import com.contacts.service.BrandService;

@RestController
@RequestMapping("/api/v1")
@Validated
public class BrandController {
    private final BrandService service;

    public BrandController(BrandService service) {
        this.service = service;
    }

    @GetMapping("/brands")
    public ResponseEntity<List<BrandDto>> getAll() {
        return ResponseEntity.ok(service.getAll());
    }

    @GetMapping("/brands/{id}")
    public ResponseEntity<BrandDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.getById(id));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/admin/brands")
    public ResponseEntity<BrandDto> create(@RequestBody @javax.validation.Valid BrandDto dto) {
        return ResponseEntity.status(201).body(service.create(dto));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/admin/brands/{id}")
    public ResponseEntity<BrandDto> update(@PathVariable Long id, @RequestBody @javax.validation.Valid BrandDto dto) {
        return ResponseEntity.ok(service.update(id, dto));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/admin/brands/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
