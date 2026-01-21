import { Component, inject, output } from '@angular/core';
import { Products } from '../products';
import { Product } from '../product/product';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-page',
  imports: [Product, FormsModule],
  templateUrl: './product-page.html',
  styleUrl: './product-page.css',
})
export class ProductPage {
  private productService = inject(Products);
  products = this.productService.getProducts();
  selectProduct(name: string){
    alert("you choised " + name)
  }
  newProductName: string = " ";
  newProductPrice: number = 0;
  addProduct(){
    if(this.newProductName){
      this.products.push({name: this.newProductName, price: this.newProductPrice});
      this.newProductName = " ";
      this.newProductPrice = 0;
    }
  }
}
