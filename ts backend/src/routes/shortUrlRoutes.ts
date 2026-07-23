import { Router } from "express";

import { ShortUrlController } from "../controller/shortUrlController";

const router = Router();

const shortUrlController = new ShortUrlController();

router.post("/shorten", shortUrlController.createShortUrl);

router.get("/:shortCode", shortUrlController.redirectToOriginalUrl);

export default router;
