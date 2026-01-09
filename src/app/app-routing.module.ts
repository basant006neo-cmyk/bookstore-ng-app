import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { BookComponent } from './pages/book/book.component';
import { BookDetailComponent } from './pages/book-detail/book-detail.component';
import { CartComponent } from './pages/cart/cart.component';
import { OrderComponent } from './pages/order/order.component';
import { LoginComponent } from './pages/login/login.component';
import { AdminLayoutComponent } from './layout/admin-layout/admin-layout.component';
import { ManageBookComponent } from './pages/admin/manage-book/manage-book.component';
import { ManageOrderComponent } from './pages/admin/manage-order/manage-order.component';
import { ManageUsersComponent } from './pages/admin/manage-users/manage-users.component';
import { AddressComponent } from './pages/address/address.component';
import { SuccessComponent } from './pages/success/success.component';
import { AuthGuard } from './guards/auth.guard';
import { AdminGuard } from './guards/admin.guard';
import { OrderDetailComponent } from './pages/order-detail/order-detail.component';
import { RegisterComponent } from './pages/register/register.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'books', component: BookComponent },
  {
    path: 'books/:id',
    component: BookDetailComponent,
  },

  { path: 'cart', component: CartComponent },
  { path: 'orders', component: OrderComponent, canActivate: [AuthGuard] },
  {
    path: 'orders/:id',
    component: OrderDetailComponent,
    canActivate: [AuthGuard],
  },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'address', component: AddressComponent, canActivate: [AuthGuard] },
  { path: 'success', component: SuccessComponent, canActivate: [AuthGuard] },

  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [AdminGuard],
    children: [
      { path: 'books', component: ManageBookComponent },
      { path: 'orders', component: ManageOrderComponent },
      { path: 'users', component: ManageUsersComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
