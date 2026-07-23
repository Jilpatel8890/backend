export class ForgotPasswordDto {
  email!: string;
}

export class LoginDto {
  email!: string;
  password!: string;
}

export class RefreshTokenDto {
  refreshToken!: string;
}

export class ResetPasswordDto {
  email!: string;
  otp!: string;
  newPassword!: string;
}

export class SignUpDto {
  name!: string;
  email!: string;
  password!: string;
}

export class VerifyOtpDto {
  email!: string;
  otp!: string;
}
