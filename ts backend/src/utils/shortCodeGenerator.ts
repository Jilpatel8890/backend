import crypto from "crypto";

export class ShortCodeGenerator {
  static generate(): string {
    return crypto.randomBytes(4).toString("hex");
  }
}
