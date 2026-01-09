import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderService } from '../order/order.service';

@Component({
  selector: 'app-order-detail',
  templateUrl: './order-detail.component.html',
  styleUrls: ['./order-detail.component.css']
})
export class OrderDetailComponent implements OnInit {
order: any;

constructor(
  private route: ActivatedRoute,
  private orderService: OrderService
) {}

ngOnInit() {
  const id = this.route.snapshot.paramMap.get('id');
  this.orderService.getOrder(id!).subscribe(res => {
    this.order = res.data;
  });
}

}
