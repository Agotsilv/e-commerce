import express = require("express");
import cors = require("cors");
import dotenv = require("dotenv");
import authRoutes from "./routes/auth";
import productRoutes from "./routes/products";
import cartRoutes from "./routes/cart";
import { errorHandler, notFoundHandler } from "./middleware/error";
import { authMiddleware } from "./middleware/auth";

dotenv.config();

const app = express();
const port = parseInt(process.env.PORT || "3000", 10);

app.use(cors());
app.use(express.json());

// ROTAS COM AUTENTICAÇÃO
app.use(authMiddleware);
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
