import { Component, inject } from '@angular/core';
import { ProductService } from '../services/product';
import { Product } from '../Models/product';
@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  service=inject(ProductService);
  featuredproducts:Product[]=this.service.getProducts().slice(0,3);

  total = 0;
available = 0;

ngOnInit() {
  this.service.getProductCount().subscribe(data => {
    this.total = data.total;
    this.available = data.available;
  });
}
}
