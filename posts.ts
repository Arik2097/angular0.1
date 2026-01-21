import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Posts {
  private http = inject(HttpClient);

  getPosts(){
    return this.http.get<any[]>('https://jsonplaceholder.typicode.com/posts')
  }
}
