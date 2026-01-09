import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CartService } from '../book/cart.service';
import { environment } from 'src/environments/environment';
import { Order } from 'src/app/models/order.model';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  constructor(private http: HttpClient, private cartService: CartService) {}

  placeOrder() {
    const cart = this.cartService.getCart();

    const payload = {
      items: cart.map((item) => ({
        bookId: item.book.id,
        quantity: item.qty,
      })),
    };

    return this.http.post(`${environment.API_URL}/order`, payload);
  }

  getMyOrders() {
    return this.http.get<{data : Order[]}>(`${environment.API_URL}/order`);
  }

  getOrder(id: string) {
    return this.http.get<{data : Order}>(`${environment.API_URL}/order/${id}`);
  }

  getAllOrders() {
    return this.http.get<{data : Order[]}>(`${environment.API_URL}/order/admin`);
  }

  updateStatus(id : number, payload : any) {
      return this.http.put(`${environment.API_URL}/order/${id}/status`, payload);
  }
}
