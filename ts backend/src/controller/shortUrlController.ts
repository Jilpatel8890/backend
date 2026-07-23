import {
  Request, 
  Response, 
  NextFunction 
} from "express";

import { ShortUrlService } from "../service/shortUrlService";
import { STATUS_CODES } from "../constants/statusCodes";
import { MESSAGES } from "../constants/messages";

export class ShortUrlController {
  private readonly shortUrlService = new ShortUrlService();

  createShortUrl = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const result = await this.shortUrlService.createShortUrl(req.body);

      res.status(STATUS_CODES.CREATED).json({
        success: true,
        message: result.message,
        data: result.data,
      });
    } catch (error) {
      next(error);
    }
  };

  redirectToOriginalUrl = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const shortCode = req.params.shortCode;

      if (!shortCode || Array.isArray(shortCode)) {
        res.status(STATUS_CODES.BAD_REQUEST).json({
          success: false,
          message: MESSAGES.SHORT_URL.INVALID_SHORT_CODE,
        });

        return;
      }

      const url = await this.shortUrlService.getOriginalUrl(shortCode);

      if (!url) {
        res.status(STATUS_CODES.NOT_FOUND).json({
          success: false,
          message: MESSAGES.SHORT_URL.NOT_FOUND,
        });

        return;
      }

      res.redirect(url.originalUrl);
    } catch (error) {
      next(error);
    }
  };
}
