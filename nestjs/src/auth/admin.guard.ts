import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from "@nestjs/common";
import { Request } from "express";
import { AuthTokenPayload } from "./token.service";

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const account = request["account"] as AuthTokenPayload | undefined;

    if (account?.role !== "admin") {
      throw new ForbiddenException("Admin-Rechte erforderlich");
    }

    return true;
  }
}
