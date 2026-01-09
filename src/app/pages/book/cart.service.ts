import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BehaviorSubject, Subject, tap } from 'rxjs';
import { Book } from 'src/app/models/book.model';
import { CartItem } from 'src/app/models/cart-item.model';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private storageKey = 'cart';
  cartChange = new BehaviorSubject(0);
  constructor(private http: HttpClient, private snack: MatSnackBar) {
    this.loadCount();
  }

  loadCount() {
    const cart = this.getCartFromStorage();
    this.cartChange.next(cart.length);
  }

  private getCartFromStorage(): CartItem[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  private saveCart(cart: CartItem[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(cart));
    this.cartChange.next(cart.length);
  }

  getCart() {
    return this.getCartFromStorage() || [];
  }

  //   addToCart(cart: CartItem) {
  //     return this.http
  //       .post(`${environment.API_URL}/cart`, cart)
  //       .pipe(tap(() => this.loadCart()));
  //   }

  //   deleteCart(id: number) {
  //     return this.http
  //       .delete(`${environment.API_URL}/cart/${id}`)
  //       .pipe(tap(() => this.loadCart()));
  //   }

  addToCart(book: Book, qty: number) {
    const cart = this.getCartFromStorage();

    const existing = cart.find((i) => i.book.id === book.id);

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: Date.now(),
        book,
        qty: qty,
      });
    }

    this.saveCart(cart);

    this.snack.open('📚 Book added to cart', 'View Cart', {
      duration: 1000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
    });
  }

  isInCart(bookId: number) {
    return this.getCartFromStorage().some((i) => i.book.id === bookId);
  }

  remove(id: number) {
    const cart = this.getCartFromStorage().filter((i) => i.id !== id);
    this.saveCart(cart);
  }

  clear() {
    this.saveCart([]);
  }
}
