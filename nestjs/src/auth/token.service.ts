import { Injectable, UnauthorizedException } from "@nestjs/common";
import { createHmac, timingSafeEqual } from "node:crypto";
import { AccountRole } from "./types/account-role.type";

export type AuthTokenPayload = {
  id: number;
  username: string;
  role: AccountRole;
  exp: number;
};

@Injectable()
export class TokenService {
  private readonly secret = process.env.AUTH_TOKEN_SECRET ?? "dev-auth-secret";
  private readonly expiresInSeconds = 60 * 60 * 2;

  createToken(payload: Omit<AuthTokenPayload, "exp">): string {
    const tokenPayload: AuthTokenPayload = {
      ...payload,
      exp: Math.floor(Date.now() / 1000) + this.expiresInSeconds,
    };
    const encodedPayload = this.encode(JSON.stringify(tokenPayload));
    const signature = this.sign(encodedPayload);

    return `${encodedPayload}.${signature}`;
  }

  verifyToken(token: string): AuthTokenPayload {
    const [encodedPayload, signature] = token.split(".");

    if (!encodedPayload || !signature) {
      throw new UnauthorizedException("Token ist ungültig");
    }

    const expectedSignature = this.sign(encodedPayload);

    if (!this.signaturesMatch(signature, expectedSignature)) {
      throw new UnauthorizedException("Token ist ungültig");
    }

    let payload: AuthTokenPayload;

    try {
      payload = JSON.parse(
        Buffer.from(encodedPayload, "base64url").toString("utf8"),
      ) as AuthTokenPayload;
    } catch {
      throw new UnauthorizedException("Token ist ungültig");
    }

    if (!this.isValidPayload(payload)) {
      throw new UnauthorizedException("Token ist ungültig");
    }

    if (payload.exp < Math.floor(Date.now() / 1000)) {
      throw new UnauthorizedException("Token ist abgelaufen");
    }

    return payload;
  }

  private sign(value: string): string {
    return createHmac("sha256", this.secret).update(value).digest("base64url");
  }

  private encode(value: string): string {
    return Buffer.from(value, "utf8").toString("base64url");
  }

  private signaturesMatch(
    signature: string,
    expectedSignature: string,
  ): boolean {
    const signatureBuffer = Buffer.from(signature);
    const expectedSignatureBuffer = Buffer.from(expectedSignature);

    return (
      signatureBuffer.length === expectedSignatureBuffer.length &&
      timingSafeEqual(signatureBuffer, expectedSignatureBuffer)
    );
  }

  private isValidPayload(payload: AuthTokenPayload): boolean {
    return (
      typeof payload.id === "number" &&
      typeof payload.username === "string" &&
      (payload.role === "user" || payload.role === "admin") &&
      typeof payload.exp === "number"
    );
  }
}
