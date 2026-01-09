import { Component } from '@angular/core';
import { OrderService } from '../../order/order.service';
import { Order } from 'src/app/models/order.model';

@Component({
  selector: 'app-manage-order',
  templateUrl: './manage-order.component.html',
  styleUrls: ['./manage-order.component.css']
})
export class ManageOrderComponent {


  orders: any[] = [];
  displayedColumns = ['id','customer','total','payment','status','date','items'];


  constructor(private orderService: OrderService) {}

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.orderService.getAllOrders().subscribe(res => {
      this.orders = res.data;
    });
  }

  getItemsCount(order : Order) {
    return order.orderItems.reduce((sum, i) => sum + i.quantity, 0);
  }

  getStatusClass(status: string) {
  return {
    'status-confirmed': status === 'CONFIRMED',
    'status-shipped': status === 'SHIPPED',
    'status-delivered': status === 'DELIVERED'
  };
}


  updateStatus(id : number, status : string ) {
    const payload = {status}
    this.orderService.updateStatus(id, payload).subscribe(() => {
      this.loadOrders();
    });
  }
}
