import { Component,OnInit,inject } from '@angular/core';
import { Productservice } from '../service/productservice';
import { Product } from '../models/product';
@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  productService=inject(Productservice);
  products: Product[] = [];
  ngOnInit() {
    this.productService.getProducts().subscribe(data => {
        this.products = data;
    });
}

getTotalProducts(): number {
    return this.products.length;
}

getAvailableProducts():number{
  return this.products.filter(product=>product.isAvailable).length;
}

getDiscountProduct():number{
  return this.products.filter(product=>(product.discount>0)).length;
}
}

   
  
  

