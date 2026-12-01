import { Injectable } from '@angular/core';
import { Product } from '../Models/product';
import { Observable, of } from 'rxjs';
@Injectable({
    providedIn:'root'
})
export class ProductService {

products: Product[] = [
  { id: 1, name: 'Laptop', description: 'Gaming Laptop', price: 1000, category: 'Electronics', image: 'laptop.jpg', isAvailable: true, discount: 15 },

  { id: 2, name: 'Smartphone', description: 'Smart Mobile Phone', price: 450, category: 'Electronics', image: 'phone.jpg', isAvailable: true, discount: 0 },

  { id: 3, name: 'Headphones', description: 'Wireless Headphones', price: 120, category: 'Accessories', image: 'headphones.jpg', isAvailable: false, discount: 10 },

  { id: 4, name: 'Smart Watch', description: 'Digital Watch', price: 180, category: 'Accessories', image: 'watch.jpg', isAvailable: true, discount: 20 },

  { id: 5, name: 'Tablet', description: 'Android Tablet', price: 300, category: 'Electronics', image: 'tablet.jpg', isAvailable: false, discount: 5 },

  { id: 6, name: 'Keyboard', description: 'Mechanical Keyboard', price: 65, category: 'Accessories', image: 'keyboard.jpg', isAvailable: true, discount: 0 },

  { id: 7, name: 'Mouse', description: 'Gaming Mouse', price: 45, category: 'Accessories', image: 'mouse.jpg', isAvailable: true, discount: 10 },

  { id: 8, name: 'Monitor', description: 'Full HD Monitor', price: 220, category: 'Electronics', image: 'monitor.jpg', isAvailable: false, discount: 0 }
];


getProducts(){
    return this.products;
}

getProductById(id:number){
    return this.products.find(p=>p.id===id);
}

addProduct(product:Product){
    this.products.push(product);
}

updateProduct(id: number, updatedProduct: Product) {
  let index = this.products.findIndex(p => p.id === id);
  if (index !== -1) {
    this.products[index] = updatedProduct;
  }
}

Deleteproduct(id:number){
    this.products=this.products.filter(p=>p.id !==id);
}
getProductsObservable(): Observable<Product[]> {
  return of(this.products);
}
getProductCount() {
  return of({
    total: this.products.length,
    available: this.products.filter(p => p.isAvailable).length
  });
}
}
