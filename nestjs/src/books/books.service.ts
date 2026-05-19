import { BadRequestException, Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateBookDto } from "./dto/create-book.dto";

@Injectable()
export class BooksService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.book.findMany({ where: { published: true } });
  }

  findByBookstore() {
    return this.prisma.bookstore.findMany({
      orderBy: { id: "asc" },
      include: {
        books: {
          where: { published: true },
          orderBy: { id: "asc" },
        },
      },
    });
  }

  createBook(dto: CreateBookDto) {
    const title = this.validateRequiredText(dto.title, "Titel");
    const subtitle = this.validateRequiredText(dto.subtitle, "Untertitel");

    return this.prisma.book.create({
      data: {
        title,
        subtitle,
        isbn: dto.isbn,
        published: dto.published ?? true,
      },
    });
  }

  deleteBook(bookId: number) {
    return this.prisma.book.delete({ where: { id: bookId } });
  }

  addBookToBookstore(bookstoreId: number, bookId: number) {
    return this.prisma.bookstore.update({
      where: { id: bookstoreId },
      data: {
        books: {
          connect: { id: bookId },
        },
      },
      include: {
        books: {
          where: { published: true },
          orderBy: { id: "asc" },
        },
      },
    });
  }

  removeBookFromBookstore(bookstoreId: number, bookId: number) {
    return this.prisma.bookstore.update({
      where: { id: bookstoreId },
      data: {
        books: {
          disconnect: { id: bookId },
        },
      },
      include: {
        books: {
          where: { published: true },
          orderBy: { id: "asc" },
        },
      },
    });
  }

  private validateRequiredText(value: string, fieldName: string): string {
    if (typeof value !== "string" || value.trim().length === 0) {
      throw new BadRequestException(`${fieldName} darf nicht leer sein`);
    }

    return value.trim();
  }
}
