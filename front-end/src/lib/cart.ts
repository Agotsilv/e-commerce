import { create } from "zustand";
import type { Product } from "../types";
import { apiAddCart, apiDeleteCart, apiGetCart, apiUpdateCart } from "./api";

export type CartItem = Product & { quantity: number; cartItemId?: string };

type CartState = {
  items: CartItem[];
  pendingItem: Product | null;
  isLoading: boolean;
  load: () => Promise<void>;
  add: (product: Product) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  setPending: (product: Product | null) => void;
};

export const useCart = create<CartState>((set, get) => ({
  items: [],
  pendingItem: null,
  isLoading: false,

  async load() {
    try {
      set({ isLoading: true });
      const apiItems = await apiGetCart();
      const normalized: CartItem[] = (apiItems as any[]).map((it: any) => {
        const product: Product = it.product ?? {
          id: String(it.productId ?? it.product_id),
          name: it.product?.name ?? it.product_name ?? "",
          code: it.product?.code ?? it.product_code,
          price: it.product?.price ?? it.unit_price ?? 0,
          imageUrl: it.product?.imageUrl,
          stock: it.product?.stock ?? it.stock ?? 0,
        };
        return {
          ...product,
          quantity: Number(it.quantity ?? 1),
          cartItemId: String(it.id),
        } as CartItem;
      });
      set({ items: normalized, isLoading: false });
    } catch (e: any) {
      set({ isLoading: false });
    }
  },

  async add(product: Product) {
    // Check stock before adding
    const currentQuantity =
      get().items.find((i) => i.id === product.id)?.quantity || 0;
    const stock = product.stock || 0;

    if (currentQuantity >= stock) {
      throw new Error(`Estoque insuficiente. Disponível: ${stock}`);
    }

    try {
      await apiAddCart(product.id, 1);
      // Refresh from server to get authoritative quantities and cart item ids
      await get().load();
    } catch {
      // fallback to local update if server fails
      const existing = get().items.find((i) => i.id === product.id);
      if (existing) {
        set({
          items: get().items.map((i) =>
            i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        });
      } else {
        set({ items: [...get().items, { ...product, quantity: 1 }] });
      }
    }
  },

  async updateQuantity(productId: string, quantity: number) {
    const item = get().items.find((i) => i.id === productId);
    if (!item) return;

    if (quantity <= 0) {
      get().remove(productId);
      return;
    }

    // Check stock before updating
    const stock = item.stock || 0;
    if (quantity > stock) {
      throw new Error(`Estoque insuficiente. Disponível: ${stock}`);
    }

    if (item.cartItemId) {
      try {
        await apiUpdateCart(item.cartItemId, quantity);
        // Update local state
        set({
          items: get().items.map((i) =>
            i.id === productId ? { ...i, quantity } : i
          ),
        });
      } catch {
        // Fallback to local update
        set({
          items: get().items.map((i) =>
            i.id === productId ? { ...i, quantity } : i
          ),
        });
      }
    } else {
      // Local update if no cartItemId
      set({
        items: get().items.map((i) =>
          i.id === productId ? { ...i, quantity } : i
        ),
      });
    }
  },

  async remove(productId: string) {
    const item = get().items.find((i) => i.id === productId);
    if (item?.cartItemId) {
      try {
        await apiDeleteCart(item.cartItemId);
      } catch {
        // ignore API errors for now
      }
    }
    set({ items: get().items.filter((i) => i.id !== productId) });
  },

  clear() {
    set({ items: [] });
  },

  setPending(product: Product | null) {
    set({ pendingItem: product });
  },
}));
