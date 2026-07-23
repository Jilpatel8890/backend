import jwt from "jsonwebtoken";
import { IAuthPayload } from "../interfaces/iAuthPayload";

export class Jwt {
  public static generateAccessToken(payload: IAuthPayload): string {
    const secret = process.env.JWT_SECRET || "default_jwt_secret";
    return jwt.sign(payload, secret, {
      expiresIn: "1h",
    });
  }

  public static generateRefreshToken(payload: object): string {
    const secret = process.env.JWT_REFRESH_KEY || "default_jwt_refresh";
    return jwt.sign(payload, secret, {
      expiresIn: "7d",
    });
  }

  public static verifyAccessToken(token: string) {
    const secret = process.env.JWT_SECRET || "default_jwt_secret";
    return jwt.verify(token, secret);
  }

  public static verifyRefreshToken(token: string) {
    const secret = process.env.JWT_REFRESH_KEY || "default_jwt_refresh";
    return jwt.verify(token, secret);
  }
}
