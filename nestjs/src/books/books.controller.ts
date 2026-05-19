import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from "@nestjs/common";
import { AdminGuard } from "../auth/admin.guard";
import { TokenAuthGuard } from "../auth/token-auth.guard";
import { BooksService } from "./books.service";
import { CreateBookDto } from "./dto/create-book.dto";

@Controller("books")
@UseGuards(TokenAuthGuard)
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll() {
    return this.booksService.findAll();
  }

  @Get("bookstores")
  findByBookstore() {
    return this.booksService.findByBookstore();
  }

  @Post()
  @UseGuards(AdminGuard)
  createBook(@Body() book: CreateBookDto) {
    return this.booksService.createBook(book);
  }

  @Delete(":bookId")
  @UseGuards(AdminGuard)
  deleteBook(@Param("bookId", ParseIntPipe) bookId: number) {
    return this.booksService.deleteBook(bookId);
  }

  @Post("bookstores/:bookstoreId/books/:bookId")
  @UseGuards(AdminGuard)
  addBookToBookstore(
    @Param("bookstoreId", ParseIntPipe) bookstoreId: number,
    @Param("bookId", ParseIntPipe) bookId: number,
  ) {
    return this.booksService.addBookToBookstore(bookstoreId, bookId);
  }

  @Delete("bookstores/:bookstoreId/books/:bookId")
  @UseGuards(AdminGuard)
  removeBookFromBookstore(
    @Param("bookstoreId", ParseIntPipe) bookstoreId: number,
    @Param("bookId", ParseIntPipe) bookId: number,
  ) {
    return this.booksService.removeBookFromBookstore(bookstoreId, bookId);
  }
}
