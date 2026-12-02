import { Component } from '@angular/core';
import { Shopping } from '../../service/shopping';
import { inject } from '@angular/core';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
   shoppingService = inject(Shopping);
        increaseCartCount() {
             this.shoppingService.addToCart(); // call the addToCart() method of the Shopping service to increase the cart count
            }
        decreaseCartCount() {
           if(this.shoppingService.cartCount() > 0) {
            this.shoppingService.cartCount.update((count) => count - 1); // decrease the cart count by 1
            }
        }
}
