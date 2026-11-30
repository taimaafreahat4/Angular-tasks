import { Component } from '@angular/core';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {

  products = [
  {id: 1,name: 'Laptop',price: 850,category: 'Electronics',isAvailable: true,discount: 15,},
  {id: 2,name: 'hedphones',price: 555,category: 'Electronics',isAvailable: true,discount: 17,},
  {id: 3,name: 'mouse',price: 444,category: 'Electronics',isAvailable: true,discount: 10,},
  {id: 4,name: 'keyboard',price: 333,category: 'Electronics',isAvailable: true,discount: 13,}
];
}
