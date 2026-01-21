import { Component, inject } from '@angular/core';
import { Task } from '../task/task';
import { Tasks } from '../tasks';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-page',
  imports: [Task, FormsModule],
  templateUrl: './task-page.html',
  styleUrl: './task-page.css',
})
export class TaskPage {
  private tasksService = inject(Tasks);
  tasks = this.tasksService.getTasks();
  selectTask(name: string){
    alert("you choise " + name)
  }
  newTaskName: string = " ";
  newTaskDone: boolean = false;
  addTask(){
    if(this.newTaskName){
      this.tasks.push({name: this.newTaskName, done: this.newTaskDone});
      this.newTaskName = " ";
      this.newTaskDone = false;
    }
  }
}
