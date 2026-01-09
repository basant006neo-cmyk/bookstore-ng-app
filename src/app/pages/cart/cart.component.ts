import { Component } from '@angular/core';
import { CartService } from '../book/cart.service';
import { CartItem } from 'src/app/models/cart-item.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
})
export class CartComponent {
  cart: CartItem[] = [];

  constructor(private cartService: CartService, private router: Router) {
    const cartData = this.cartService.getCart();
    if (cartData.length) {
      this.cart = cartData;
      console.log(this.cart);
    }
  }

  get total() {
    return this.cart.reduce((sum, item) => sum + item.book.price * item.qty, 0);
  }

  checkout() {
    const token = localStorage.getItem('token');

    if (token) {
      this.router.navigate(['/address']);
    } else {
      this.router.navigate(['/login'], {
        queryParams: { redirect: '/address' },
      });
    }
  }

  removeItem(id: number) {
    this.cartService.remove(id);
    this.cart = this.cartService.getCart();
  }
}
