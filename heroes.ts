import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Heroes {
  getHeroes() {
    return [
      { name: 'arik', power: 'fly' },
      { name: 'dovi', power: 'swim' },
      { name: 'itsik', power: 'jump' }
    ];
  };
};
