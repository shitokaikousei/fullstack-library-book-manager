import { Injectable } from "@nestjs/common";
import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify(scrypt);
const keyLength = 64;

@Injectable()
export class PasswordHasherService {
  async hash(password: string): Promise<string> {
    const salt = randomBytes(16).toString("hex");
    const derivedKey = (await scryptAsync(password, salt, keyLength)) as Buffer;

    return `${salt}:${derivedKey.toString("hex")}`;
  }

  async verify(password: string, storedHash: string): Promise<boolean> {
    const [salt, hash] = storedHash.split(":");

    if (!salt || !hash) {
      return false;
    }

    const hashedBuffer = Buffer.from(hash, "hex");
    const derivedKey = (await scryptAsync(
      password,
      salt,
      hashedBuffer.length,
    )) as Buffer;

    return (
      hashedBuffer.length === derivedKey.length &&
      timingSafeEqual(hashedBuffer, derivedKey)
    );
  }
}
