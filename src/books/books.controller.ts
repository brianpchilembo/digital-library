
import { Controller, Get, Param } from '@nestjs/common';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll() {
    return this.booksService.getAllBooks();
  }
  // IMPORTANT: put this BEFORE :id
  @Get('author/:author')
  getByAuthor(@Param('author') author: string) {
    return this.booksService.getBooksByAuthor(author);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.booksService.getBookById(Number(id));
  }
  
}