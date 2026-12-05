package com.project.GooFoodoo.controller;

import com.project.GooFoodoo.entity.product;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.project.GooFoodoo.repository.productRepository;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin("*")
public class productController {
    @Autowired
    private productRepository productRepository;

    @GetMapping("/allProducts")
    public List<product> getAllProduct(){
        return productRepository.findAll();
    }

    @PostMapping("/addProduct")
    public product addProduct(@RequestBody product p){
        return productRepository.save(p);
    }

    @DeleteMapping("/{id}")
    public void deleteProduct(@PathVariable Long id){
        productRepository.deleteById(id);
    }

    @PutMapping("/{id}")
    public product updateProduct(@PathVariable Long id,@RequestBody product p){
        product existing=productRepository.findById(id).orElseThrow();

        existing.setName(p.getName());
        existing.setPrice(p.getPrice());
        existing.setCategory(p.getCategory());
        existing.setImage(p.getImg());

        return  productRepository.save(existing);
    }

}
