// import { OrderItem } from "./order-item.model";

// export interface Order {
//   id: number;
//   date: string;
//   total: number;
//   status: 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
//   items: OrderItem[];
// }


export interface OrderItem {
  book: {
    title: string;
    price: number;
    image: string;
  };
  quantity: number;
}

export interface Order {
  id: number;
  total: number;
  status: string;
  createdAt: string;
  orderItems: OrderItem[];
}
