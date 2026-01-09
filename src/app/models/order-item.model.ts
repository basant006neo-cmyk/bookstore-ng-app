import { Book } from "./book.model";

export interface OrderItem {
  book: Book;
  quantity: number;
  price: number;
}