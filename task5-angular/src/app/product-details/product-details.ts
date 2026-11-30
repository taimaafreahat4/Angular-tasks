import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  id=0;
  product: any;
  products = [
  {id: 1, name: 'Laptop', price: 850, category: 'Electronics', isAvailable: true, discount: 15},
  {id: 2, name: 'hedphones', price: 555, category: 'Electronics', isAvailable: true, discount: 17},
  {id: 3, name: 'mouse', price: 444, category: 'Electronics', isAvailable: true, discount: 10},
  {id: 4, name: 'keyboard', price: 333, category: 'Electronics', isAvailable: true, discount: 13}
];
constructor(private route:ActivatedRoute){
  this.id=Number(this.route.snapshot.paramMap.get('id'));
  this.product=this.products.find(x=>x.id===this.id);

}
}
