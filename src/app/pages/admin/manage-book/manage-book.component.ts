import { Component, OnInit } from '@angular/core';
import { Book } from 'src/app/models/book.model';
import { BookService } from './book.service';
import { MatDialog } from '@angular/material/dialog';
import { BookDialogComponent } from 'src/app/pages/admin/book-dialog/book-dialog.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ConfirmDialogComponent } from 'src/app/shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-manage-book',
  templateUrl: './manage-book.component.html',
  styleUrls: ['./manage-book.component.css'],
})
export class ManageBookComponent implements OnInit {
  books: Book[] = [];

  constructor(
    private dialog: MatDialog,
    private bookService: BookService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.getBooks();
  }

  getBooks() {
    this.bookService.getBooks().subscribe((res) => {
      this.books = res.data;
    });
  }

  openAdd() {
    const dialogRef = this.dialog.open(BookDialogComponent, {
      width: '400px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;

      // console.log('New Book:', result);
      this.bookService.addBook(result).subscribe(
        (data) => {
          // console.log(data);
          this.snackBar.open('Book Added Successfully', 'Close', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: ['success-snackbar'],
          });
          this.getBooks();
        },
        (error) => {
          this.snackBar.open('Failed to add book', 'Close', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: ['error-snackbar'],
          });
        }
      );
    });
  }

  openEdit(book: Book) {
    const dialogRef = this.dialog.open(BookDialogComponent, {
      width: '400px',
      data: book,
    });

    dialogRef.afterClosed().subscribe((result) => {
      this.bookService.updateBook(book.id, result).subscribe((data) => {
        // console.log(data);
        this.snackBar.open('Book Updated Successfully', 'Close', {
          duration: 3000,
          horizontalPosition: 'right',
          verticalPosition: 'top',
          panelClass: ['success-snackbar'],
        });
        this.getBooks();
      });
    });
  }

  deleteBook(book: Book) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: { message: 'Are you sure you want to delete this book?' },
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (!confirmed) return;

      // this.books = this.books.filter(b => b.id !== book.id);
      this.bookService.deleteBook(book.id).subscribe((data) => {
        this.snackBar.open('Book deleted', 'Close', {
          duration: 3000,
          horizontalPosition: 'right',
          verticalPosition: 'top',
          panelClass: ['success-snackbar'],
        });
      });

      this.getBooks();
    });
  }
}
