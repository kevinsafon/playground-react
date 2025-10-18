export interface Book {
  id: string;
  title: string;
  category: string;
  author: string;
  publicationDate: string;
  price: number;
}

export type NewBookData = Omit<Book, 'id'>;
