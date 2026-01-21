import { Component, inject } from '@angular/core';
import { Heroes } from '../heroes';
import { Hero } from '../hero/hero';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-heroes-page',
  imports: [Hero, FormsModule],
  templateUrl: './heroes-page.html',
  styleUrl: './heroes-page.css',
})
export class HeroesPage {
  private HeroesService = inject(Heroes);
  heroes = this.HeroesService.getHeroes();
  newHeroName: string = " ";
  newHeroPower: string = " ";
  addHero(){
    if(this.newHeroName) {
      this.heroes.push({name: this.newHeroName, power: this.newHeroPower})
      this.newHeroName = " "
      this.newHeroPower = " "
    }
  }
  
}
