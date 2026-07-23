import { LoginDto, SignUpDto, VerifyOtpDto } from "../dto/authDTO";

export interface IAuthService {
  signup(data: SignUpDto): Promise<{
    message: string;
    email: string;
  }>;

  login(data: LoginDto): Promise<{
    message: string;
    email: string;
  }>;

  verifyOtp(data: VerifyOtpDto): Promise<{
    message: string;
    accessToken: string;
    refreshToken: string;
  }>;

  forgotPassword(email: string): Promise<{
    message: string;
    email: string;
  }>;

  resetPassword(
    email: string,
    otp: string,
    newPassword: string
  ): Promise<{
    message: string;
  }>;

  refreshAccessToken(
    refreshToken: string,
    accessToken?: string
  ): Promise<{
    accessToken: string;
  }>;

  logout(accessToken?: string): Promise<{
    message: string;
  }>;
}