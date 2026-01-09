import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { NavbarComponent } from './layout/navbar/navbar.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import { MatSelectModule } from '@angular/material/select'; 


import { HomeComponent } from './pages/home/home.component';
import { BookComponent } from './pages/book/book.component';
import { BookDetailComponent } from './pages/book-detail/book-detail.component';
import { CartComponent } from './pages/cart/cart.component';
import { OrderComponent } from './pages/order/order.component';
import { LoginComponent } from './pages/login/login.component';
import { AdminLayoutComponent } from './layout/admin-layout/admin-layout.component';
import { ManageBookComponent } from './pages/admin/manage-book/manage-book.component';
import { ManageOrderComponent } from './pages/admin/manage-order/manage-order.component';
import { EditBookDialogComponent } from './pages/admin/edit-book-dialog/edit-book-dialog.component';
import { ManageUsersComponent } from './pages/admin/manage-users/manage-users.component';
import { AuthInterceptor } from './interceptors/auth.interceptor';
import { BookDialogComponent } from './pages/admin/book-dialog/book-dialog.component';
import { ConfirmDialogComponent } from './shared/confirm-dialog/confirm-dialog.component';
import { AddressComponent } from './pages/address/address.component';
import { SuccessComponent } from './pages/success/success.component';
import { OrderDetailComponent } from './pages/order-detail/order-detail.component';
import { LoaderInterceptor } from './core/loader.interceptor';
import { ErrorInterceptor } from './core/error.interceptor';
import { RegisterComponent } from './pages/register/register.component';

// import {} from '@angular/material/'

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    BookComponent,
    BookDetailComponent,
    CartComponent,
    OrderComponent,
    LoginComponent,
    NavbarComponent,
    AdminLayoutComponent,
    ManageBookComponent,
    ManageOrderComponent,
    EditBookDialogComponent,
    ManageUsersComponent,
    BookDialogComponent,
    ConfirmDialogComponent,
    AddressComponent,
    SuccessComponent,
    OrderDetailComponent,
    RegisterComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatToolbarModule,
    MatFormFieldModule,
    MatInputModule,
    MatSidenavModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    MatProgressBarModule,
    MatTableModule,
    MatSelectModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true,
    },
    { provide: HTTP_INTERCEPTORS, useClass: LoaderInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
