import User from "../models/userModels";
import Role from "../models/roleModels";
import Otp from "../models/otpModels";
import RefreshToken from "../models/refreshTokenModel";


import { HashUtil } from "../utils/hashUtil";
import { Jwt } from "../utils/jwt";
import { Otp as OtpUtil } from "../utils/otp";
import { SendMail as SendMailUtil } from "../utils/sendMails";
import { authLogger } from "../utils/logger";

import { MESSAGES } from "../constants/messages";

import {
  LoginDto,
  SignUpDto,
  VerifyOtpDto,
} from "../dto/authDTO";

import { IAuthService } from "../interfaces/iAuthService";

export class AuthService implements IAuthService {
  public async signup(data: SignUpDto) {
    const existingUser = await User.findOne({
      where: { email: data.email },
    });

    if (existingUser) {
      authLogger.warn({
        event: "SIGNUP_FAILED_EMAIL_EXISTS",
        email: data.email,
      });

      throw new Error(MESSAGES.AUTH.EMAIL_ALREADY_EXISTS);
    }

    const userRole = await Role.findOne({
      where: { name: "User" },
    });

    if (!userRole) {
      authLogger.error({
        event: "USER_ROLE_NOT_FOUND",
      });

      throw new Error(MESSAGES.AUTH.USER_ROLE_NOT_FOUND);
    }

    const hashedPassword = await HashUtil.hashPassword(data.password);

    const user = await User.create({
        name: data.name,
        email: data.email,
        password: hashedPassword,
        roleId: userRole.id,
        isVerified: false,

        profileImage: "",
        bio: null,
        gender: null,
        dob: null,
        address: null,
  });

    authLogger.info({
      event: "SIGNUP_SUCCESS",
      userId: user.id,
      email: user.email,
    });

    return {
      message: MESSAGES.AUTH.USER_REGISTERED,
      email: user.email,
    };
  }

  public async login(data: LoginDto) {
    const user = await User.findOne({
      where: { email: data.email },
    });

    if (!user) {
      authLogger.warn({
        event: "LOGIN_FAILED_USER_NOT_FOUND",
        email: data.email,
      });

      throw new Error(MESSAGES.AUTH.INVALID_CREDENTIALS);
    }

    const isMatch = await HashUtil.comparePassword(
      data.password,
      user.password
    );

    if (!isMatch) {
      authLogger.warn({
        event: "LOGIN_FAILED_INVALID_PASSWORD",
        userId: user.id,
        email: user.email,
      });

      throw new Error(MESSAGES.AUTH.INVALID_CREDENTIALS);
    }

    const otp = OtpUtil.generateOtp();

    const hashedOtp = await HashUtil.hashOtp(otp.trim());

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await Otp.destroy({
      where: { userId: user.id },
    });

    await Otp.create({
      userId: user.id,
      otp: hashedOtp,
      expiresAt,
    });

    SendMailUtil.sendOtpEmail(user.email, otp);

    authLogger.info({
      event: "OTP_GENERATED",
      userId: user.id,
      email: user.email,
    });

    return {
      message: MESSAGES.AUTH.OTP_SENT,
      email: user.email,
    };
  }

  public async verifyOtp(data: VerifyOtpDto) {
    const user = await User.findOne({
      where: { email: data.email },
    });

    if (!user) {
      authLogger.warn({
        event: "OTP_VERIFY_USER_NOT_FOUND",
        email: data.email,
      });

      throw new Error(MESSAGES.AUTH.USER_NOT_FOUND);
    }

    const otpRecord = await Otp.findOne({
      where: { userId: user.id },
      order: [["createdAt", "DESC"]],
    });

    if (!otpRecord) {
      authLogger.warn({
        event: "OTP_NOT_FOUND",
        userId: user.id,
      });

      throw new Error(MESSAGES.AUTH.OTP_NOT_FOUND);
    }

    const isOtpValid = await HashUtil.compareOtp(
      data.otp.trim(),
      otpRecord.otp
    );

    if (!isOtpValid) {
      authLogger.warn({
        event: "INVALID_OTP",
        userId: user.id,
      });

      throw new Error(MESSAGES.AUTH.INVALID_OTP);
    }

    if (otpRecord.expiresAt < new Date()) {
      authLogger.warn({
        event: "OTP_EXPIRED",
        userId: user.id,
      });

      await Otp.destroy({
        where: { userId: user.id },
      });

      throw new Error(MESSAGES.AUTH.OTP_EXPIRED);
    }

    await Otp.destroy({
      where: { userId: user.id },
    });

    user.isVerified = true;

    await user.save();

    const accessToken = Jwt.generateAccessToken({
      userId: user.id,
      roleId: user.roleId,
    });

    const refreshToken = Jwt.generateRefreshToken({
      userId: user.id,
    });

    await RefreshToken.create({
      userId: user.id,
      token: refreshToken,
    });

    authLogger.info({
      event: "LOGIN_SUCCESS",
      userId: user.id,
      email: user.email,
    });

    return {
      message: MESSAGES.AUTH.OTP_VERIFIED,
      accessToken,
      refreshToken,
    };
  }

  public async forgotPassword(email: string) {
    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      authLogger.warn({
        event: "FORGOT_PASSWORD_USER_NOT_FOUND",
        email,
      });

      throw new Error(MESSAGES.AUTH.USER_NOT_FOUND);
    }

    const otp = OtpUtil.generateOtp();

    const hashedOtp = await HashUtil.hashOtp(otp.trim());

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await Otp.destroy({
      where: { userId: user.id },
    });

    await Otp.create({
      userId: user.id,
      otp: hashedOtp,
      expiresAt,
    });

    await SendMailUtil.sendOtpEmail(user.email, otp);

    authLogger.info({
      event: "FORGOT_PASSWORD_OTP_GENERATED",
      userId: user.id,
      email: user.email,
    });

    return {
      message: MESSAGES.AUTH.OTP_SENT,
      email: user.email,
    };
  }

  public async resetPassword(
    email: string,
    otp: string,
    newPassword: string
  ) {
    if (!email || !otp || !newPassword) {
      throw new Error(MESSAGES.AUTH.PASSWORD_RESET_REQUIRED_FIELDS);
    }

    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      authLogger.warn({
        event: "RESET_PASSWORD_FAILED",
        reason: "USER_NOT_FOUND",
        email,
      });

      throw new Error(MESSAGES.AUTH.USER_NOT_FOUND);
    }

    const otpRecord = await Otp.findOne({
      where: { userId: user.id },
      order: [["createdAt", "DESC"]],
    });

    if (!otpRecord) {
      authLogger.warn({
        event: "RESET_PASSWORD_FAILED",
        reason: "OTP_RECORD_NOT_FOUND",
        email,
      });

      throw new Error(MESSAGES.AUTH.OTP_NOT_FOUND);
    }

    const isOtpValid = await HashUtil.compareOtp(
      otp.trim(),
      otpRecord.otp
    );

    if (!isOtpValid) {
      authLogger.warn({
        event: "RESET_PASSWORD_FAILED",
        reason: "INVALID_OTP",
        email,
      });

      throw new Error(MESSAGES.AUTH.INVALID_OTP);
    }

    if (otpRecord.expiresAt < new Date()) {
      await Otp.destroy({
        where: { userId: user.id },
      });

      authLogger.warn({
        event: "RESET_PASSWORD_FAILED",
        reason: "OTP_EXPIRED",
        email,
      });

      throw new Error(MESSAGES.AUTH.OTP_EXPIRED);
    }

    const hashedPassword = await HashUtil.hashPassword(newPassword);

    user.password = hashedPassword;

    await user.save();

    await Otp.destroy({
      where: { userId: user.id },
    });

    authLogger.info({
      event: "RESET_PASSWORD_SUCCESS",
      userId: user.id,
      email: user.email,
    });

    return {
      message: MESSAGES.AUTH.PASSWORD_RESET_SUCCESS,
    };
  }

  public async refreshAccessToken(
    refreshToken: string,
    accessToken?: string
  ) {
    if (!refreshToken) {
      throw new Error(MESSAGES.AUTH.REFRESH_TOKEN_REQUIRED);
    }

    if (accessToken) {
      try {
        Jwt.verifyAccessToken(accessToken);

        return {
          accessToken,
        };
      } catch {}
    }

    const tokenRecord = await RefreshToken.findOne({
      where: {
        token: refreshToken,
      },
    });

    if (!tokenRecord) {
      throw new Error(MESSAGES.AUTH.INVALID_REFRESH_TOKEN);
    }

    const decoded: any = Jwt.verifyRefreshToken(refreshToken);

    const user = await User.findByPk(decoded.userId);
    if (!user) {
      throw new Error(MESSAGES.USER.USER_NOT_FOUND);
    }

    const newAccessToken = Jwt.generateAccessToken({
      userId: user.id,
      roleId: user.roleId,
    });

    return {
      accessToken: newAccessToken,
    };
  }

  public async logout(accessToken?: string) {
    if (!accessToken) {
      throw new Error(MESSAGES.AUTH.ACCESS_TOKEN_REQUIRED);
    }

    const decoded: any = Jwt.verifyAccessToken(accessToken);

    if (!decoded.userId) {
      throw new Error(MESSAGES.AUTH.INVALID_ACCESS_TOKEN);
    }

    await RefreshToken.destroy({
      where: {
        userId: decoded.userId,
      },
    });

    authLogger.info({
      event: "LOGOUT_SUCCESS",
      userId: decoded.userId,
    });

    return {
      message: MESSAGES.AUTH.LOGGED_OUT,
    };
  }

  public async resendOtp(email: string) {
    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      authLogger.warn({
        event: "RESEND_OTP_USER_NOT_FOUND",
        email,
      });

      throw new Error(MESSAGES.AUTH.USER_NOT_FOUND);
    }

    const otp = OtpUtil.generateOtp();

    const hashedOtp = await HashUtil.hashOtp(otp.trim());

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await Otp.destroy({
      where: { userId: user.id },
    });

    await Otp.create({
      userId: user.id,
      otp: hashedOtp,
      expiresAt,
    });

    await SendMailUtil.sendOtpEmail(user.email, otp);

    authLogger.info({
      event: "OTP_RESENT",
      userId: user.id,
      email: user.email,
    });

    return {
      message: MESSAGES.AUTH.OTP_RESENT,
      email: user.email,
    };
  }
}