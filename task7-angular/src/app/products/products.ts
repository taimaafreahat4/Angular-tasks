import { Component,inject,OnInit } from '@angular/core';
import { Productservice } from '../service/productservice';
import { Product } from '../models/product';
@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit{
  productService=inject(Productservice);
  products: Product[] = [];
  ngOnInit() {
    this.productService.getProducts().subscribe(data => {
        this.products = data;
    });



}}
