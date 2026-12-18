import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { Post } from '../Model/post';
// import { service } from '@angular/core';
@Injectable({
  providedIn: 'root',
})
// @service({
//   providedIn: 'root',
// })
export class PostService {
  // inject the HttpClient service using the inject function instead of the constructor dependency injection
                          private http = inject(HttpClient);
 // constructor(private http: HttpClient) {}
 // apiurl or endpoint of the api from where we are fetching the data
                          private apiUrl = 'https://jsonplaceholder.typicode.com/posts';




 // getPosts() method to fetch the data from the API
  getPosts() 
  {
    return this.http.get<Post[]>(`${this.apiUrl}?_limit=10`); // here we are using the get() method of the HttpClient service to fetch the data from the API and returning the observable of type Post[] which is defined in the post.ts file
  }

  // getPostById() method to fetch the data from the API based on the id of the post
  getPostById(id: number) {
    return this.http.get<Post>(`${this.apiUrl}/${id}`); // here we are using the get() method of the HttpClient service to fetch the data from the API based on the id of the post and returning the observable of type Post which is defined in the post.ts file
  }
  // addpost method for adding the post to the API
  addpost(post: Omit<Post, 'id'>) {
    return this.http.post<Post>(this.apiUrl,post); // here we are using the post() method of the HttpClient service to add the post to the API and returning the observable of type Post which is defined in the post.ts file
 }

//  updatePost method for updating the existing post of the api
updatePost(post: Post,id:number) {
  return this.http.put<Post>(`${this.apiUrl}/${id}`, post); // here we are using the put() method of the HttpClient service to update the existing post of the api and returning the observable of type Post which is defined in the post.ts file
}
deletePost(id:number){
  return this.http.delete(`${this.apiUrl}/${id}`);
}
}
