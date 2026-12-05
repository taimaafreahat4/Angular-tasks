import { Component,OnInit,inject } from '@angular/core';
import { Productservice } from '../service/productservice';
import { Product } from '../models/product';
@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories implements OnInit {
  productService=inject(Productservice);
  products:Product[]=[];
categories:string[]=[] //هذه المصفوفة ستخزن أسماء التصنيفات فقط.
numberofproducts:number[]=[] //هذه المصفوفة ستخزن عدد المنتجات لكل تصنيف.
selectedCategory:string=''; //هذه المتغير ستخزن التصنيف المحدد من قبل المستخدم.
filteredProducts: Product[] = [];
  ngOnInit(){
    this.productService.getProducts().subscribe(data=>{
      this.products=data;
      this.categories=[...new Set(
        this.products.map(product=>product.category)
      )];
      this.numberofproducts = this.categories.map(category =>
        this.products.filter(product => product.category === category).length
      );
      
    })
  }
  selectCategory(category: string) {
    this.selectedCategory = category;
    this.filteredProducts = this.products.filter(product => product.category === category);
  };
}
