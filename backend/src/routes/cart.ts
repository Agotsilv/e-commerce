import { Router, type Request, type Response } from "express";
import { body, param, validationResult } from "express-validator";
import db from "../db";
import { authMiddleware } from "../middleware/auth";

const router = Router();

// Todas as rotas abaixo exigem usuário autenticado
router.use(authMiddleware);

// Utilitário: obtém ou cria o carrinho do usuário e retorna o ID
async function getOrCreateCartId(userId: number): Promise<number> {
  let cart = await db("carts").where({ user_id: userId }).first();
  if (!cart) {
    const [newId] = await db("carts").insert({ user_id: userId });
    return newId as number;
  }
  return cart.id as number;
}

// GET /cart
// Objetivo: listar todos os itens do carrinho do usuário autenticado.
// Resposta: { success: true, data: { items: Array<{id, product_id, product_name, product_code, quantity, unit_price}> } }
router.get("/", async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const cart = await db("carts").where({ user_id: userId }).first();
  if (!cart) return res.json({ success: true, data: { items: [] } });
  const items = await db("cart_items")
    .join("products", "cart_items.product_id", "products.id")
    .where("cart_items.cart_id", cart.id)
    .select(
      "cart_items.id",
      "cart_items.product_id",
      "products.name as product_name",
      "products.code as product_code",
      "products.stock",
      "cart_items.quantity",
      "cart_items.unit_price"
    );
  return res.json({ success: true, data: { items } });
});

// POST /cart
// Objetivo: adicionar um produto ao carrinho do usuário (ou somar quantidade se já existir).
// Body: { productId: number, quantity?: number } (quantity padrão = 1)
// Resposta: 201 em caso de sucesso.
router.post(
  "/",
  [
    body("productId").isInt({ min: 1 }),
    body("quantity").optional().isInt({ min: 1 }),
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: { message: "Dados inválidos", details: errors.array() },
      });
    }
    const userId = req.user!.id;
    const { productId, quantity = 1 } = req.body as {
      productId: number;
      quantity?: number;
    };

    const product = await db("products").where({ id: productId }).first();
    if (!product)
      return res
        .status(404)
        .json({ success: false, error: { message: "Produto não encontrado" } });

    const cartId = await getOrCreateCartId(userId);
    const existing = await db("cart_items")
      .where({ cart_id: cartId, product_id: productId })
      .first();
    if (existing) {
      await db("cart_items")
        .where({ id: existing.id })
        .update({ quantity: existing.quantity + quantity });
    } else {
      await db("cart_items").insert({
        cart_id: cartId,
        product_id: productId,
        quantity,
        unit_price: product.price,
      });
    }
    return res.status(201).json({ success: true });
  }
);

// PUT /cart/:id
// Objetivo: atualizar a quantidade de um item específico do carrinho (pelo ID do item).
// Params: id (ID do item no carrinho)
// Body: { quantity: number >= 1 }
// Resposta: 200 em caso de sucesso.
router.put(
  "/:id",
  [param("id").isInt({ min: 1 }), body("quantity").isInt({ min: 1 })],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: { message: "Dados inválidos", details: errors.array() },
      });
    }
    const userId = req.user!.id;
    const itemId = parseInt(req.params.id as string, 10);
    const { quantity } = req.body as { quantity: number };

    const cart = await db("carts").where({ user_id: userId }).first();
    if (!cart)
      return res.status(404).json({
        success: false,
        error: { message: "Carrinho não encontrado" },
      });

    const item = await db("cart_items")
      .where({ id: itemId, cart_id: cart.id })
      .first();
    if (!item)
      return res
        .status(404)
        .json({ success: false, error: { message: "Item não encontrado" } });

    await db("cart_items").where({ id: itemId }).update({ quantity });
    return res.json({ success: true });
  }
);

// DELETE /cart/:id
// Objetivo: remover um item do carrinho (pelo ID do item).
// Params: id (ID do item no carrinho)
// Resposta: 204 em caso de sucesso (sem corpo).
router.delete(
  "/:id",
  [param("id").isInt({ min: 1 })],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: { message: "Dados inválidos", details: errors.array() },
      });
    }
    const userId = req.user!.id;
    const itemId = parseInt(req.params.id as string, 10);

    const cart = await db("carts").where({ user_id: userId }).first();
    if (!cart)
      return res.status(404).json({
        success: false,
        error: { message: "Carrinho não encontrado" },
      });

    const deleted = await db("cart_items")
      .where({ id: itemId, cart_id: cart.id })
      .del();
    if (!deleted)
      return res
        .status(404)
        .json({ success: false, error: { message: "Item não encontrado" } });

    return res.status(204).send();
  }
);

export default router;
