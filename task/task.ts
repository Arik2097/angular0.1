import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input() taskName: string = '';
  @Input() taskIsDone: boolean = true;
  @Output() taskClick = new EventEmitter<string>();
  onClick(){
    this.taskClick.emit(this.taskName);
  }
}
