import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-shopping-item',
  imports: [],
  templateUrl: './shopping-item.html',
  styleUrl: './shopping-item.css',
})
export class ShoppingItem {
  @Input() shoppingName: string = "";
  @Input() shoppingQuantity: number = 0;
  @Input() shoppingBought: boolean = true;
  @Output() shoppingClick = new EventEmitter<string>();
  onClick(){
    this.shoppingClick.emit(this.shoppingName)
  };
};
