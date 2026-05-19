import { Module } from "@nestjs/common";
import { PrismaModule } from "../prisma/prisma.module";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { AdminGuard } from "./admin.guard";
import { PasswordHasherService } from "./password-hasher.service";
import { TokenAuthGuard } from "./token-auth.guard";
import { TokenService } from "./token.service";

@Module({
  imports: [PrismaModule],
  controllers: [AuthController],
  providers: [
    AuthService,
    PasswordHasherService,
    TokenService,
    TokenAuthGuard,
    AdminGuard,
  ],
  exports: [TokenService, TokenAuthGuard, AdminGuard],
})
export class AuthModule {}
