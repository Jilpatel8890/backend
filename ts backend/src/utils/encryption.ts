import crypto from "crypto";
import { MESSAGES } from "../constants/messages";

const ALGORITHM = "aes-256-gcm";
const IV_LENGTH = 12;
const AUTH_TAG_LENGTH = 16;

const getEncryptionKey = (): Buffer => {
  const secret =
    process.env.ENCRYPTION_KEY || process.env.JWT_SECRET || "default_encryption_key_change_me";

  return crypto.createHash("sha256").update(secret).digest();
};

export class EncryptionUtil {
  public static encrypt(plainText: string): string {

    const iv = 
    crypto.randomBytes(IV_LENGTH);
    
    const key = getEncryptionKey();

    const cipher = crypto.createCipheriv(ALGORITHM, key, iv);

    const encrypted = Buffer.concat([cipher.update(plainText, "utf8"), cipher.final()]);

    const authTag = cipher.getAuthTag();

    return [iv.toString("base64"), authTag.toString("base64"), encrypted.toString("base64")].join(
      ":"
    );
  }

  public static decrypt(encryptedPayload: string): string {
    const parts = encryptedPayload.split(":");

    if (parts.length !== 3) {
      throw new Error(MESSAGES.ENCRYPTION.INVALID_PAYLOAD_FORMAT);
    }

    const [ivBase64, authTagBase64, encryptedBase64] = parts;

    const iv = Buffer.from(ivBase64, "base64");
    const authTag = Buffer.from(authTagBase64, "base64");
    const encrypted = Buffer.from(encryptedBase64, "base64");

    if (iv.length !== IV_LENGTH) {
      throw new Error(MESSAGES.ENCRYPTION.INVALID_INITIALIZATION_VECTOR);
    }

    if (authTag.length !== AUTH_TAG_LENGTH) {
      throw new Error(MESSAGES.ENCRYPTION.INVALID_AUTHENTICATION_TAG);
    }

    const key = getEncryptionKey();
    const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
    decipher.setAuthTag(authTag);

    const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);

    return decrypted.toString("utf8");
  }

  public static encryptJson(data: unknown): string {
    return this.encrypt(JSON.stringify(data));
  }

  public static decryptJson<T = unknown>(encryptedPayload: string): T {
    const decrypted = this.decrypt(encryptedPayload);
    return JSON.parse(decrypted) as T;
  }
}
