import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories implements OnInit {

  loading = true;

  categories: any[] = [];

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {

    setTimeout(() => {

      this.categories = [
        { id: 1, name: 'Electronics' },
        { id: 2, name: 'Accessories' },
        { id: 3, name: 'Computers' },
        { id: 4, name: 'Smartphones' }
      ];

      this.loading = false;

      this.cdr.detectChanges();

    }, 2000);

  }
}