import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  @Input() productName: string = '' ;
  @Input() productPrice: number = 0;
  @Output() productClick = new EventEmitter<string>();
  onClick(){
    this.productClick.emit(this.productName);
  }
}
