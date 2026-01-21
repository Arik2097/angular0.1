import { Component, inject } from '@angular/core';
import { Heroes } from '../heroes';

@Component({
  selector: 'app-hero-count',
  imports: [],
  templateUrl: './hero-count.html',
  styleUrl: './hero-count.css',
})
export class HeroCount {
  private heroService = inject(Heroes);
  count = this.heroService.getHeroes().length;
}
