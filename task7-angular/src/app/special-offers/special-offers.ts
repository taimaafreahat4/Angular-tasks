import { Component,inject,OnInit } from '@angular/core';
import { Product } from '../models/product';
import { Productservice } from '../service/productservice';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  styleUrl: './special-offers.css',
  templateUrl: './special-offers.html',
})
export class SpecialOffers implements OnInit {
  discountedProducts:Product[]=[];
  productService=inject(Productservice);
  products:Product[]=[];
  ngOnInit(){
    this.productService.getProducts().subscribe(data=>this.products=data);
    this.discountedProducts=this.products.filter(product=>product.discount>0);
  }
  getFinalPrice(product:Product):number{
    return product.price -(product.price)*(product.discount/100);
  }
}
