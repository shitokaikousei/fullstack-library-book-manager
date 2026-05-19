import { AccountRole } from "../types/account-role.type";

export class AuthCredentialsDto {
  username!: string;
  password!: string;
  confirmPassword?: string;
  role?: AccountRole;
}
