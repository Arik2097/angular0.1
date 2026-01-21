import { Component, inject } from '@angular/core';
import { ShoppingItem } from '../shopping-item/shopping-item';
import { Shopping } from '../shopping';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-shopping-page',
  imports: [ShoppingItem, FormsModule],
  templateUrl: './shopping-page.html',
  styleUrl: './shopping-page.css',
})
export class ShoppingPage {
  private shoppingService = inject(Shopping);
  shoppingItem = this.shoppingService.getShopping();
  selectShopping(name: string){
    alert("you choised " + name)
  };
  newShoppingName: string = " ";
  newShoppingQuantity: number = 0;
  newShoppingBought: boolean = false;
  addNewItem(){
    if(this.newShoppingName){
      this.shoppingItem.push({name: this.newShoppingName, quantity: this.newShoppingQuantity, bought: this.newShoppingBought});
      this.newShoppingName = " ";
      this.newShoppingQuantity = 0;
      this.newShoppingBought = false;
    }
  }
};
