import { 
  Request, 
  Response, 
  NextFunction 
} from "express";

import { AuthService } from "../service/authService";
import { STATUS_CODES } from "../constants/statusCodes";

export class AuthController {

  private readonly authService = new AuthService();

  signup = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    
    try {
      const result = await this.authService.signup(req.body);

      res.status(STATUS_CODES.CREATED).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  login = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {

    try {
      const result = await this.authService.login(req.body);

      const { message, ...rest } = result as any;

      res.status(STATUS_CODES.OK).json({
        success: true,
        message,
        data: rest,
      });
    } catch (error) {
      next(error);
    }
  };

  verifyOtp = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {

    try {
      const result = await this.authService.verifyOtp(req.body);

      res.cookie("refreshToken", result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000, 
      });

      res.status(STATUS_CODES.OK).json({
        success: true,
        message: result.message,
        data: {
          accessToken: result.accessToken,
        },
      });
    } catch (error) {
      next(error);
    }
  };

  forgotPassword = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const result = await this.authService.forgotPassword(req.body.email);

      res.status(STATUS_CODES.OK).json({
        success: true,
        message: result.message,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  resetPassword = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const result = await this.authService.resetPassword(
        req.body.email,
        req.body.otp,
        req.body.newPassword
      );

      res.status(STATUS_CODES.OK).json({
        success: true,
        message: result.message,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  refreshToken = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    
    try {
      const authHeader = req.headers.authorization;

      const accessToken = authHeader?.startsWith("Bearer ") ? authHeader.split(" ")[1] : undefined;

      const refreshToken = req.cookies.refreshToken;

      const result = await this.authService.refreshAccessToken(
        refreshToken,
        accessToken
      );

      res.status(STATUS_CODES.OK).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  logout = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {

    try {
      const authHeader = req.headers.authorization;

      const accessToken = authHeader?.startsWith("Bearer ") ? authHeader.split(" ")[1] : undefined;

      const result = await this.authService.logout(accessToken);

      res.status(STATUS_CODES.OK).json({
        success: true,
        message: result.message,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  public resendOtp = async (
  req: Request,
  res: Response,
  next: NextFunction
  ) => {
    try {
      const { email } = req.body;

      const result = await this.authService.resendOtp(email);

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  };
}
