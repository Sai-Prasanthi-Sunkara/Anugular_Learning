import { Injectable } from '@angular/core';
// import { Service } from '@angular/core';
import { signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
// export class Shopping {}
// @Service()
export class Shopping {
  cartCount= signal<number>(0); // signal to hold the cart count
  addToCart() {
    this.cartCount.update((count) => count + 1); // update the cart count when an item is added to the cart
  }
  removeFromCart() {
    this.cartCount.update((count) => count - 1); // update the cart count when an item is removed from the cart
  }
}
