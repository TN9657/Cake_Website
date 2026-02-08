package com.sweetdelights.pastry.controller;

import com.sweetdelights.pastry.dto.CategoryResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/api/categories")
@CrossOrigin(origins = "http://localhost:3000")
public class CategoryController {

    @GetMapping
    public ResponseEntity<List<CategoryResponse>> getAllCategories() {
        List<CategoryResponse> categories = Arrays.asList(
            new CategoryResponse("Cakes", "🍰"),
            new CategoryResponse("Pastries", "🧁"),
            new CategoryResponse("Cookies", "🍪"),
            new CategoryResponse("Rolls", "🥐"),
            new CategoryResponse("Drinks", "☕")
        );
        return ResponseEntity.ok(categories);
    }
}
