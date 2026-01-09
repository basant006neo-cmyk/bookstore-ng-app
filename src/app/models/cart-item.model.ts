import { Book } from "./book.model";

export interface CartItem {
  id : number;
  // bookId: number;
  book : Book;
  qty: number;
}