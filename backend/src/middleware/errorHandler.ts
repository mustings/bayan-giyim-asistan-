import type { Request, Response, NextFunction } from "express";

export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({ error: "Endpoint bulunamadi" });
}

/**
 * Express, 4 parametreli middleware'i hata isleyici olarak tanir.
 * Beklenmeyen hatalarin istemciye stack trace sizdirmadan JSON olarak
 * donmesini saglar; sunucu tarafinda tam hata loglanir.
 */
export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction): void {
  console.error(`Beklenmeyen hata [${req.method} ${req.originalUrl}]:`, err);

  if (err instanceof SyntaxError && "body" in err) {
    res.status(400).json({ error: "Gecersiz JSON govdesi" });
    return;
  }

  if (res.headersSent) return;
  res.status(500).json({ error: "Sunucu hatasi, lutfen tekrar deneyin" });
}
