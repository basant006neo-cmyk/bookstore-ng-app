import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Book } from 'src/app/models/book.model';
import { BookService } from '../admin/manage-book/book.service';
import { CartService } from '../book/cart.service';

@Component({
  selector: 'app-book-detail',
  templateUrl: './book-detail.component.html',
  styleUrls: ['./book-detail.component.css'],
})
export class BookDetailComponent implements OnInit {
  book!: Book;

  constructor(
    private route: ActivatedRoute,
    private cartService : CartService,
    private bookService: BookService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.bookService.getBook(+id!).subscribe((res) => {
      this.book = res.data;
    });
  }

   onAddCart(book: Book) {
    this.cartService.addToCart(book, 1);
  }

  get inCart() {
  return this.cartService.isInCart(this.book.id);
}

}
