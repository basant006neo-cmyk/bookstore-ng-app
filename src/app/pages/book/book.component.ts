import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { BOOKS } from 'src/app/data/books';
import { CartService } from './cart.service';
import { CartItem } from 'src/app/models/cart-item.model';
import { Book } from 'src/app/models/book.model';
import { BookService } from 'src/app/pages/admin/manage-book/book.service';

@Component({
  selector: 'app-book',
  templateUrl: './book.component.html',
  styleUrls: ['./book.component.css'],
})
export class BookComponent implements OnInit {
  filteredBooks: Book[] = [];
  search = '';

  addToCart = new FormGroup({
    bookId: new FormControl<number | null>(null, Validators.required),
    qty: new FormControl<number | null>(null, Validators.required),
  });

  constructor(
    private cartService: CartService,
    private bookService: BookService
  ) {}

  ngOnInit(): void {
    this.getBooks();
  }

  getBooks() {
    return this.bookService.getBooks().subscribe((res) => {
      // data['image'] = 'https://m.media-amazon.com/images/I/81uRUnI9Y3L._AC_UF1000,1000_QL80_.jpg'
      this.filteredBooks = res.data.map((book) => {
        return {
          ...book,
          // image:
          //   'https://m.media-amazon.com/images/I/81uRUnI9Y3L._AC_UF1000,1000_QL80_.jpg',
        };
      });
    });
  }

  onAddCart(book: Book) {
    this.cartService.addToCart(book, 1);
  }

  isInCart(bookId: number) {
    return this.cartService.isInCart(bookId);
  }
}
