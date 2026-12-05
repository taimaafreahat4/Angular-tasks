import { Injectable } from '@angular/core';
import { Product } from '../models/product';
import { Observable, of } from 'rxjs';
@Injectable({
    providedIn: 'root'}
)
export class Productservice {
    products: Product[] = [
        {
            id: 1,
            name: 'Laptop',
            description: 'Dell Laptop, Core i7, 16GB RAM',
            price: 850,
            category: 'Electronics',
            image: 'laptop.jpg',
            isAvailable: true,
            discount: 10
        },
        {
            id: 2,
            name: 'Smartphone',
            description: 'Samsung Galaxy S21, 128GB Storage',
            price: 699,
            category: 'Electronics',
            image: 'smartphone.jpg',
            isAvailable: true,
            discount: 15
        },
        {
            id: 3,
            name: 'Headphones',
            description: 'Sony WH-1000XM4, Noise Cancelling',
            price: 350,
            category: 'Electronics',
            image: 'headphones.jpg',
            isAvailable: false,
            discount: 5
        },
        {
            id: 4,
            name: 'Coffee Maker',
            description: 'Nespresso Vertuo, Espresso Machine',
            price: 200,
            category: 'Home Appliances',
            image: 'coffeemaker.jpg',
            isAvailable: true,
            discount: 20
        },
        {
            id: 5,
            name: 'Gaming Console',
            description: 'PlayStation 5, 825GB SSD',
            price: 499,
            category: 'Electronics',
            image: 'gamingconsole.jpg',
            isAvailable: true,
            discount: 0
        }
    ]

    getProducts(): Observable<Product[]> {
        return of(this.products);
    }

    getProductById(id:number):Observable<Product |undefined>{
        return of(this.products.find(product=>product.id===id));
    }
}
