package com.project.GooFoodoo.controller;

import com.project.GooFoodoo.entity.product;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.project.GooFoodoo.repository.productRepository;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/products")
@CrossOrigin("*")
public class productController {
    @Autowired
    private productRepository productRepository;

    @GetMapping("/allProducts")
//    public List<product> getAllProduct(){
////        return productRepository.findAll();
////    }
    public ResponseEntity<?> getAllProduct(){
        List<product> p=productRepository.findAll();
        if(p.isEmpty()){
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("msg","No products"));
        }

        return ResponseEntity.ok((p));
    }
//    for update
//    fetch first,edit then save
    @GetMapping("/{id}")
    public ResponseEntity<?> getProduct(@PathVariable Long id){
        Optional<product> pro=productRepository.findById(id);
        if(pro.isEmpty()){
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("msg","Product not found"));
        }

        return ResponseEntity.ok(pro.get());
    }

    @PostMapping("/addProduct")
//    public product addProduct(@RequestBody product p){
//        return productRepository.save(p);
//    }
    public ResponseEntity<?> addProduct(@RequestBody product p){
        if(p.getName() == null || p.getName().isBlank()){
            return  ResponseEntity.badRequest().body(Map.of("msg","Name is require"));
        }

        if(p.getCategory() == null || p.getCategory().isBlank()){
            return ResponseEntity.badRequest().body(Map.of("msg","Category is require"));
        }

        if(p.getImg() == null || p.getImg().isBlank()){
            return ResponseEntity.badRequest().body(Map.of("msg","Image is require"));
        }

        if(p.getPrice() == null){
            return ResponseEntity.badRequest().body(Map.of("msg","Price is require"));
        }

        if(productRepository.existsByNameIgnoreCase(p.getName().trim())){
            return  ResponseEntity.badRequest().body(Map.of("msg","This product is already existed"));
        }

        productRepository.save(p);

        return ResponseEntity.ok().body(Map.of("msg","Product added"));
    }

    @DeleteMapping("/{id}")
//    public void deleteProduct(@PathVariable Long id){
//        productRepository.deleteById(id);
//    }
    public ResponseEntity<?> deleteProduct(@PathVariable Long id){
        if(!productRepository.existsById(id)){
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("msg","Can not delete this product"));
        }

        productRepository.deleteById(id);

        return ResponseEntity.ok().body(Map.of("msg","Product id:"+id+" successfully deleted"));
    }


    @PutMapping("/{id}")
//    public product updateProduct(@PathVariable Long id,@RequestBody product p){
//        product existing=productRepository.findById(id).orElseThrow();
//
//        existing.setName(p.getName());
//        existing.setPrice(p.getPrice());
//        existing.setCategory(p.getCategory());
//        existing.setImage(p.getImg());
//
//        return  productRepository.save(existing);
//    }
    public ResponseEntity<?> updateProduct(@PathVariable Long id,@RequestBody product p){
//        single row
        Optional<product> pro=productRepository.findById(id);

        if(pro.isEmpty()){
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("msg","Can not update, This id("+id+") is not " +
                    "found"));
        }

        product thisIsObj=pro.get();
        if(p.getName() != null && !p.getName().isBlank()){
            thisIsObj.setName(p.getName().trim());
        }

        if(p.getImg() != null && !p.getImg().isBlank()){
            thisIsObj.setImage(p.getImg().trim());
        }

        if(p.getCategory() != null && !p.getCategory().isBlank()){
            thisIsObj.setCategory(p.getCategory().trim());
        }

        if(p.getPrice() != null){
            if(p.getPrice() < 0){
                return ResponseEntity.badRequest().body(Map.of("msg","Price can not be less than zero"));
            }
            thisIsObj.setPrice(p.getPrice());

        }
        productRepository.save(thisIsObj);

        return ResponseEntity.ok().body(Map.of("msg","Updated Successfull"));

    }

}
