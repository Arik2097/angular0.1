import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  @Input() heroName: string = '';
  @Input() heroPower: string = '';
  @Output() heroClick = new EventEmitter<string>();
  onClick(){
    this.heroClick.emit(this.heroName);
  }
} 
