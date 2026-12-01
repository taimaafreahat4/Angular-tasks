import { Component, inject } from '@angular/core';
import { ProductService } from '../services/product';
import { Product } from '../Models/product';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-product',
  standalone: false,
  templateUrl: './add-product.html',
  styleUrl: './add-product.css'
})
export class AddProduct {

  service = inject(ProductService);
  router = inject(Router);

  product: Product = {
    id: 0,
    name: '',
    description: '',
    price: 0,
    category: '',
    image: '',
    isAvailable: true,
    discount: 0
  };

  addProduct() {
    this.product.id = Date.now();
    this.service.addProduct(this.product);
    this.router.navigate(['/products']);
  }

}