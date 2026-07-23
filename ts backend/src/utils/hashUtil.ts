import bcrypt from "bcrypt";

export class HashUtil {
  public static async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
  }

  public static async comparePassword(password: string, hashed: string): Promise<boolean> {
    return bcrypt.compare(password, hashed);
  }

  public static async hashOtp(otp: string): Promise<string> {
    return bcrypt.hash(otp, 10);
  }

  public static async compareOtp(otp: string, hashed: string): Promise<boolean> {
    return bcrypt.compare(otp, hashed);
  }
}
