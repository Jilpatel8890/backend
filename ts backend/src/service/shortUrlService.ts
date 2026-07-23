import ShortUrl from "../models/shortUrlModel";

import { CreateShortUrlDto } from "../dto/shortUrlDTO";

import { ShortCodeGenerator } from "../utils/shortCodeGenerator";
import { MESSAGES } from "../constants/messages";

export class ShortUrlService {
  async createShortUrl(data: CreateShortUrlDto) {
    const existingUrl = await ShortUrl.findOne({
      where: {
        originalUrl: data.originalUrl,
      },
    });

    if (existingUrl) {
      const error = new Error(MESSAGES.SHORT_URL.ALREADY_EXISTS) as Error & {
        statusCode: number;
      };

      error.statusCode = 409;

      throw error;
    }

    const shortCode = ShortCodeGenerator.generate();

    const url = await ShortUrl.create({
      originalUrl: data.originalUrl,
      shortCode,
    });

    return {
      message: MESSAGES.SHORT_URL.CREATED,
      data: {
        originalUrl: url.originalUrl,
        shortUrl: `http://localhost:3000/${url.shortCode}`,
      },
    };
  }

  async getOriginalUrl(shortCode: string) {
    return await ShortUrl.findOne({
      where: {
        shortCode,
      },
    });
  }
}
