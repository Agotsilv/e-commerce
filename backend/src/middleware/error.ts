import type { NextFunction, Request, Response } from "express";

// Tratador de erros padrão
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  const status = (err as any)?.status || 500;
  const message = (err as any)?.message || "Erro interno do servidor";
  return res.status(status).json({ success: false, error: { message } });
}

// Helper para 404
export function notFoundHandler(_req: Request, res: Response) {
  return res
    .status(404)
    .json({ success: false, error: { message: "Rota não encontrada" } });
}
