


import { Injectable } from '@nestjs/common';

@Injectable()
export class BooksService {

  private books = [
    { id: 1, title: 'The Hobbit', author: 'J.R.R. Tolkien', year: 1937 },
    { id: 2, title: '1984', author: 'George Orwell', year: 1949 },
    { id: 3, title: 'Harry Potter', author: 'J.K. Rowling', year: 1997 },
    { id: 4, title: 'The Alchemist', author: 'Paulo Coelho', year: 1988 },
  ];

  getAllBooks() {
    return this.books;
  }

  getBookById(id: number) {
  const book = this.books.find(book => book.id === id);

  if (!book) {
    return { message: 'Book not found' };
  }

  return book;
}
getBooksByAuthor(author: string) {
  const books = this.books.filter(
    book => book.author.toLowerCase() === author.toLowerCase()
  );

  if (books.length === 0) {
    return { message: 'No books found for this author' };
  }

  return books;
}

}
