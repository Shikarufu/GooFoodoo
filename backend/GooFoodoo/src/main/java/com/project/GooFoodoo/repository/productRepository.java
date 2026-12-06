package com.project.GooFoodoo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.project.GooFoodoo.entity.product;
import org.springframework.stereotype.Repository;

@Repository
public interface productRepository extends JpaRepository<product,Long> {
    boolean existsByNameIgnoreCase(String trim);
}
