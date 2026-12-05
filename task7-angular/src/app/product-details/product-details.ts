import { Component,inject,OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Productservice } from '../service/productservice';
import { Product } from '../models/product';
@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit { 
productService=inject(Productservice);
route=inject(ActivatedRoute);
product:Product |undefined;
ngOnInit(): void {
  const id=Number(this.route.snapshot.paramMap.get('id'));

this.productService.getProductById(id).subscribe(
  data=>this.product=data);
}
getFinalPrice():number{
  if(this.product){
    return this.product.price -(this.product.price)*(this.product.discount/100);
  }  
  return 0;
}
}