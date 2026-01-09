import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AddressService } from './address.service';
import { OrderService } from '../order/order.service';
import { CartService } from '../book/cart.service';

@Component({
  selector: 'app-address',
  templateUrl: './address.component.html',
  styleUrls: ['./address.component.css'],
})
export class AddressComponent {
  addressForm = new FormGroup({
    name: new FormControl('', Validators.required),
    phone: new FormControl('', Validators.required),
    street: new FormControl('', Validators.required),
    city: new FormControl('', Validators.required),
    state: new FormControl('', Validators.required),
    pincode: new FormControl('', Validators.required),
  });

  constructor(
    private addressService: AddressService,
    private orderService: OrderService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit() {
    this.addressService.getLatestAddress().subscribe((res) => {
      if (res.data) this.addressForm.patchValue(res.data);
    });
  }

  submit() {
    if (!this.addressForm.value) {
      return;
    }

    this.addressService
      .saveAddress(this.addressForm.value)
      .subscribe((res) => {
        this.orderService.placeOrder().subscribe(() => {
          this.cartService.clear(); // empty cart
          this.router.navigate(['/success']);
        });
      }); 
  }
}
