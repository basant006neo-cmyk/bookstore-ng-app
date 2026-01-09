import { Component } from '@angular/core';
import { BOOKS } from 'src/app/data/books';
import { Book } from 'src/app/models/book.model';
import { BookService } from '../admin/manage-book/book.service';
import { Router } from '@angular/router';
import { CartService } from '../book/cart.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  books: Book[] = [];
  showViewMore = true;

  constructor(
    private bookService: BookService,
    private cartService: CartService,
    private router: Router
  ) {
    this.bookService.getBooks().subscribe((res) => {
      this.books = res.data.slice(0, 3).map((el) => {
        return {
          ...el, 
        };
      });
    });
  }

  goToBooks() {
    this.router.navigate(['/books']);
  }

  isInCart(bookId: number) {
  return this.cartService.isInCart(bookId);
}

 
  onAddCart(book: Book) {
    this.cartService.addToCart(book, 1);
  }
}
