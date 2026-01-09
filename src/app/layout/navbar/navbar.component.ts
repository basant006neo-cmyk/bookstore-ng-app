import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/pages/book/cart.service';
import { AuthService } from 'src/app/pages/login/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
})
export class NavbarComponent implements OnInit {
  cartCount = 0;
  user: any = null;
  constructor(private cartService: CartService, private authService : AuthService) {}

  ngOnInit() {
    const userData = localStorage.getItem('user');
    // if (userData) {
    //   this.user = JSON.parse(userData);
    // }

    this.authService.user$.subscribe((user) => {
      this.user = user;
    });

    this.cartService.cartChange.subscribe((count) => {
      this.cartCount = count;
    });

    this.cartService.loadCount();
  }

  logout() {
    // localStorage.clear();
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.location.href = '/';
  }
}
