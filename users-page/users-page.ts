import { Component, inject } from '@angular/core';
import { Users } from '../users';

@Component({
  selector: 'app-users-page',
  imports: [],
  templateUrl: './users-page.html',
  styleUrl: './users-page.css',
})
export class UsersPage {
  private userService = inject(Users);
  users: any[] = [];

  ngOnInit(){
    this.userService.getUsers().subscribe(data => {
      this.users = data;
    });
  };
};
