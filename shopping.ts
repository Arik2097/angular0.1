import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Shopping {
  getShopping(){
    return[
      {name: "milk", quantity: 2, bought: true },
      {name: "eggs", quantity: 4, bought: true },
      {name: "water", quantity: 10, bought: false }
    ];
  };
};
