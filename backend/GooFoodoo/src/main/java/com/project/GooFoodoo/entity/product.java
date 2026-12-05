package com.project.GooFoodoo.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "products")
public class product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private Double price;
    private String category;
    private String img;

//    Setter
    public void setId(Long id) {
        this.id = id;
    }
    public void setName(String name){
        this.name=name;
    }
    public void setPrice(Double price){
        this.price=price;
    }
    public void setCategory(String category){
        this.category=category;
    }
    public void setImage(String img){
        this.img=img;
    }
//    getter
    public Long getId() {
        return id;
    }
    public String getName(){
        return name;
    }
    public Double getPrice(){
        return price;
    }
    public String getCategory(){
        return category;
    }
    public String getImg(){
        return img;
    }

}
