import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';
import { PostService } from '../../service/post-service';
import { Post } from '../../Model/post';
import { signal } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [RouterLink, RouterLinkActive,RouterOutlet],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
// implemnts OnInit (life cycle hook)
export class Home  {

  // programetic navigation with help of the router service 
  // inject the Router service using the inject function instead of the constructor dependency injection


  private router:Router=inject(Router);
  login(){
     // programetic navigation usig through the navigate() method
    this.router.navigate(['/pages_routing/login']);

  }
  register(){
     // programetic navigation usig through the navigateByUrl() method
this.router.navigateByUrl('/pages_routing/register');
}

 // programetic navigation usig through the navigateByUrl() method including the route parameters
view(product_id:number){
  this.router.navigateByUrl('/pages_routing/product-details/'+ product_id); //here the navigateByUrl expects the string so that we are using the "+" contactinating the id
  console.log(product_id)
}
views(category:string,sort_price:string){
  this.router.navigate(["/pages_routing/products"],{queryParams:{category:category,sort:sort_price}});
}

// injecting the PostService to fetch the data from the API
private postService=inject(PostService);
protected posts=signal<Post[]>([]); // signal to hold the posts data
// protected post=signal<Post>({userId:0,id:0,title:'',body:''});
//  // signal to hold the post data
protected searchPost =signal<Post | null>(null);

// using the ngOnInit life cycle hook to fetch the data from the API
// ngOnInit(): void {
//   this.postService.getPosts().subscribe((data: Post[]) => {
//     this.posts.set(data);
//   });
//  }
  loadPosts() {
    this.postService.getPosts().subscribe(data => {
      this.posts.set(data);
    });
  }
// getpostbyid method to fetch the data from the API based on the id of the post
getPostById(id:number){
  this.postService.getPostById(id).subscribe(data=>{
this.searchPost.set(data);
  })
}

// addpost method to add the post to the API
addPost(){
  const newPost={
    userId:1,
    title:'new post',
    body:'this is a new post'};
    this.postService.addpost(newPost).subscribe(data=>{
    this.posts.update(posts=>[data,...posts]); 
     console.log('API response:', this.posts);// here we are using the update() method of the signal to update the posts signal with the new post added to the API
  })
}

updatePost(id:number){
  // const updatedPost={...this.post(),title:'updated post',body:'this is an updated post'};
  //   const currentPost = this.post();

 
const currentPost = this.posts().find(post => post.id === id);
 // here we are using the find() method of the array to find the post with the id passed as parameter and returning the post object
 if (!currentPost) {console.log("post was not found");
  return;
 }
  const updatedPost = {
    ...currentPost,
    title: 'updated post',
    body: 'this is an updated post'
  };
  this.postService.updatePost(updatedPost,id).subscribe(data=>{
     console.log('API response:', data);
    this.posts.update(posts=>posts.map(post=>post.id===id?data:post)); // here we are using the update() method of the signal to update the posts signal with the updated post added to the API
  });
}

deletePost(id:number){
  this.postService.deletePost(id).subscribe(()=>{
    this.posts.update(posts=>posts.filter(item=>item.id!=id));// here we are using the update() method of the signal to update the posts signal with the deleted post removed from the API
  })
}


}
