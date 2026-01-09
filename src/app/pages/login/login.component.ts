import { Component, OnInit } from '@angular/core';
import { AuthService } from './auth.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {
  redirectUrl = '/';
  fromCheckout = false;
  message = '';
  loginForm = new FormGroup({
    email: new FormControl('basant@gmail.com', [
      Validators.required,
      Validators.email,
    ]),
    password: new FormControl('1234', Validators.required),
  });

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.redirectUrl = params['redirect'] || '/';

      if (this.redirectUrl === '/address') {
        this.fromCheckout = true;
      }
    });

    if (this.route.snapshot.queryParamMap.get('registered')) {
      this.message = 'Account created successfully. Please login.';
    }
  }

  login() {
    if (this.loginForm.invalid) {
      return;
    }

    const { email, password } = this.loginForm.value;
    this.authService
      .login(email as string, password as string)
      .subscribe(({ data }) => {
        // console.log(data);
        localStorage.setItem('token', data.access_token);
        localStorage.setItem('user', JSON.stringify(data.user));
        this.authService.setUser(data.user);
        this.router.navigateByUrl(this.redirectUrl);
      });
  }
}
