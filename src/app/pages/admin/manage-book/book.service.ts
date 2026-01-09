import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Book } from 'src/app/models/book.model';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  constructor(private http: HttpClient) {}

  getBooks() {
    return this.http.get<{data : Book[]}>(`${environment.API_URL}/books`);
  }

  getBook(id : number) {
    return this.http.get<{data : Book}>(`${environment.API_URL}/books/${id}`);
  }

  addBook(book: Book) {
    return this.http.post<{data : Book}>(`${environment.API_URL}/books`, book);
  }

  updateBook(id : number,book: Book) {
    return this.http.patch<{data : Book}>(`${environment.API_URL}/books/${id}`, book);
  }

  deleteBook(id : number) {
    return this.http.delete<{data : Book}>(`${environment.API_URL}/books/${id}`);
  }
}
