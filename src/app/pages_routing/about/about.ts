import { Component } from '@angular/core';
import { Shopping} from '../../service/shopping';
import { inject } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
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