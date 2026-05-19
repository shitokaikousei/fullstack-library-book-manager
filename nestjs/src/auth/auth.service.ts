import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { Prisma } from "../../generated/prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { AuthCredentialsDto } from "./dto/auth-credentials.dto";
import { PasswordHasherService } from "./password-hasher.service";
import { TokenService } from "./token.service";
import { AccountRole } from "./types/account-role.type";

type AuthResponse = {
  id: number;
  username: string;
  role: AccountRole;
  token: string;
};

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly passwordHasher: PasswordHasherService,
    private readonly tokenService: TokenService,
  ) {}

  async register(dto: AuthCredentialsDto): Promise<AuthResponse> {
    const username = this.validateUsername(dto.username);
    const password = this.validatePassword(dto.password);
    const role = this.normalizeRole(dto.role, "user");

    this.ensurePasswordsMatch(password, dto.confirmPassword);
    await this.ensureUsernameIsAvailable(username);

    const passwordHash = await this.passwordHasher.hash(password);

    try {
      if (role === "admin") {
        const admin = await this.prisma.admin.create({
          data: { username, password: passwordHash },
        });

        return this.createAuthResponse(admin.id, admin.username, role);
      }

      const user = await this.prisma.user.create({
        data: { username, password: passwordHash },
      });

      return this.createAuthResponse(user.id, user.username, role);
    } catch (error) {
      if (this.isUniqueConstraintError(error)) {
        throw new ConflictException("Der Benutzername ist bereits vergeben");
      }

      throw error;
    }
  }

  async login(dto: AuthCredentialsDto): Promise<AuthResponse> {
    const username = this.validateUsername(dto.username);
    const password = this.validatePassword(dto.password);

    if (dto.role) {
      return this.loginWithRole(
        username,
        password,
        this.normalizeRole(dto.role, "user"),
      );
    }

    const user = await this.prisma.user.findUnique({ where: { username } });
    const admin = user
      ? null
      : await this.prisma.admin.findUnique({ where: { username } });
    const account = user ?? admin;
    const role: AccountRole = user ? "user" : "admin";

    if (!account) {
      throw new UnauthorizedException("Benutzername oder Passwort ist falsch");
    }

    const passwordMatches = await this.passwordHasher.verify(
      password,
      account.password,
    );

    if (!passwordMatches) {
      throw new UnauthorizedException("Benutzername oder Passwort ist falsch");
    }

    return this.createAuthResponse(account.id, account.username, role);
  }

  private async loginWithRole(
    username: string,
    password: string,
    role: AccountRole,
  ): Promise<AuthResponse> {
    const account =
      role === "admin"
        ? await this.prisma.admin.findUnique({ where: { username } })
        : await this.prisma.user.findUnique({ where: { username } });

    if (!account) {
      throw new UnauthorizedException("Benutzername oder Passwort ist falsch");
    }

    const passwordMatches = await this.passwordHasher.verify(
      password,
      account.password,
    );

    if (!passwordMatches) {
      throw new UnauthorizedException("Benutzername oder Passwort ist falsch");
    }

    return this.createAuthResponse(account.id, account.username, role);
  }

  private async ensureUsernameIsAvailable(username: string): Promise<void> {
    const [user, admin] = await Promise.all([
      this.prisma.user.findUnique({ where: { username } }),
      this.prisma.admin.findUnique({ where: { username } }),
    ]);

    if (user || admin) {
      throw new ConflictException("Der Benutzername ist bereits vergeben");
    }
  }

  private validateUsername(username: string): string {
    if (typeof username !== "string" || username.trim().length === 0) {
      throw new BadRequestException("Der Benutzername darf nicht leer sein");
    }

    return username.trim();
  }

  private validatePassword(password: string): string {
    if (typeof password !== "string" || password.length === 0) {
      throw new BadRequestException("Das Passwort darf nicht leer sein");
    }

    return password;
  }

  private ensurePasswordsMatch(
    password: string,
    confirmPassword: string | undefined,
  ): void {
    if (confirmPassword !== undefined && password !== confirmPassword) {
      throw new BadRequestException("Die Passwörter stimmen nicht überein");
    }
  }

  private normalizeRole(
    role: AccountRole | undefined,
    defaultRole: AccountRole,
  ): AccountRole {
    if (!role) {
      return defaultRole;
    }

    if (role !== "user" && role !== "admin") {
      throw new BadRequestException("Der Kontotyp ist ungültig");
    }

    return role;
  }

  private isUniqueConstraintError(error: unknown): boolean {
    return (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    );
  }

  private createAuthResponse(
    id: number,
    username: string,
    role: AccountRole,
  ): AuthResponse {
    return {
      id,
      username,
      role,
      token: this.tokenService.createToken({ id, username, role }),
    };
  }
}
