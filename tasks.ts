import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Tasks {
  getTasks() {
    return [
      { name: 'buy milk', done: true },
      { name: 'study', done: false },
      { name: 'phone call', done: true }
    ];
  };
};
