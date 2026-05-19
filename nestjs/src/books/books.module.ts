import { Module } from "@nestjs/common";
import { BooksService } from "./books.service";
import { BooksController } from "./books.controller";
import { PrismaModule } from "../prisma/prisma.module";
import { AuthModule } from "../auth/auth.module";

@Module({
  providers: [BooksService],
  controllers: [BooksController],
  imports: [PrismaModule, AuthModule],
})
export class BooksModule {}
