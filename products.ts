import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Products {
  getProducts() {
    return [
      { name: 'phone', price: 3000 },
      { name: 'guitar', price: 800 },
      { name: 'food', price: 200 }
    ];
  };
};
