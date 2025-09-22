import { Router, type Request, type Response } from "express";
import db from "../db";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  const page = Math.max(parseInt((req.query.page as string) || "1", 10), 1);
  const limit = Math.min(
    Math.max(
      parseInt(
        (req.query.limit as string) || (req.query.pageSize as string) || "10",
        10
      ),
      1
    ),
    100
  );

  const offset = (page - 1) * limit;
  const countRow = await db("products").count({ count: "*" }).first();
  const total = Number((countRow as any)?.count ?? 0);

  const items = await db("products")
    .select("*")
    .limit(limit)
    .offset(offset)
    .orderBy("id", "asc");

  return res.json({
    success: true,
    data: { items, pagination: { page, limit, total } },
  });
});

router.get("/search", async (req: Request, res: Response) => {
  const q = (req.query.q as string) || "";
  if (!q) return res.json({ success: true, data: { items: [] } });

  const like = `%${q}%`;

  const items = await db("products")
    .whereLike("name", like)
    .orWhereLike("code", like)
    .orderBy("id", "asc")
    .limit(50);

  return res.json({ success: true, data: { items } });
});

export default router;
