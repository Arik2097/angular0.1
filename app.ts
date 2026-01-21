import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Hero } from './hero/hero';
import { Product } from './product/product';
import { Task } from './task/task';
import { Heroes } from './heroes';
import { HeroCount } from './hero-count/hero-count';
import { Products } from './products';
import { Tasks } from './tasks';
import { Shopping } from './shopping';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Hero, Product, Task, HeroCount, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('argular-tour-ofheroes');
  myName: string = 'arik';
  myAge: number = 21;
  toggelStudent() {
    this.isStudent = !this.isStudent;
  }
  isStudent: boolean = false;
  city: string = 'jerusalem';
  fruits: string[] = ['apple', 'banana', 'orange'];
  count: number = 0;
  increment() {
    if (this.count > 10) {
      alert('big')
    }
    this.count = this.count + 1;
  }
  decrement() {
    if (this.count > 0) {
      this.count = this.count - 1;
    }
  }
  private heroesService = inject(Heroes);
  heroes = this. heroesService.getHeroes();
  private productsService = inject(Products);
  products = this.productsService.getProducts();
  private tasksService = inject(Tasks);
  tasks = this.tasksService.getTasks();
  private shoppingService = inject(Shopping);
  shopping = this.shoppingService.getShopping();
  
}
