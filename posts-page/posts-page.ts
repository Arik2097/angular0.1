import { Component, inject } from '@angular/core';
import { Posts } from '../posts';

@Component({
  selector: 'app-posts-page',
  imports: [],
  templateUrl: './posts-page.html',
  styleUrl: './posts-page.css',
})
export class PostsPage {
  private postsService = inject(Posts)
  posts: any[] = [];

  ngOnInit(){
    this.postsService.getPosts().subscribe(data => {
      this.posts = data
    });
  };
};
