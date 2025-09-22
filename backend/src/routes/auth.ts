import { Router, type Request, type Response } from "express";
import { body, validationResult } from "express-validator";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../db";

const router = Router();

const registerValidation = [
  body("name").isString().trim().notEmpty(),
  body("email").isEmail().normalizeEmail(),
  body("password").isString().isLength({ min: 6 }),
];

router.post(
  "/register",
  registerValidation,
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: { message: "Dados inválidos", details: errors.array() },
      });
    }
    const { name, email, password } = req.body as {
      name: string;
      email: string;
      password: string;
    };
    const existing = await db("users").where({ email }).first();
    if (existing) {
      return res
        .status(409)
        .json({ success: false, error: { message: "E-mail já cadastrado" } });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const [id] = await db("users").insert({
      name,
      email,
      password_hash: passwordHash,
    });

    // Generate JWT token
    const secret = process.env.JWT_SECRET || "dev_secret_change_me";
    const token = jwt.sign({ id, email }, secret, {
      expiresIn: "1d",
    });

    return res.status(201).json({ success: true, data: { token } });
  }
);

const loginValidation = [
  body("email").isEmail().normalizeEmail(),
  body("password").isString().notEmpty(),
];

router.post("/login", loginValidation, async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: { message: "Dados inválidos", details: errors.array() },
    });
  }
  const { email, password } = req.body as { email: string; password: string };
  const user = await db("users").where({ email }).first();
  if (!user) {
    return res
      .status(401)
      .json({ success: false, error: { message: "Credenciais inválidas" } });
  }
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) {
    return res
      .status(401)
      .json({ success: false, error: { message: "Credenciais inválidas" } });
  }
  const secret = process.env.JWT_SECRET || "dev_secret_change_me";
  const token = jwt.sign({ id: user.id, email: user.email }, secret, {
    expiresIn: "1d",
  });
  return res.status(200).json({ success: true, data: { token } });
});

export default router;
