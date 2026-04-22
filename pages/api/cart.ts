import type { NextApiRequest, NextApiResponse } from "next";
import { clearCart, listCartItems, upsertCartItem } from "@/lib/cartStore";

function getCartId(req: NextApiRequest): string {
  const raw = Array.isArray(req.query.cartId) ? req.query.cartId[0] : req.query.cartId;
  return typeof raw === "string" ? raw.trim() : "";
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const cartId = getCartId(req);
  if (!cartId) return res.status(400).json({ error: "cartId is required" });

  if (req.method === "GET") {
    const items = listCartItems(cartId);
    return res.status(200).json({ items });
  }

  if (req.method === "PUT") {
    const productId = Number(req.body?.productId);
    const qty = Number(req.body?.qty);
    if (!Number.isFinite(productId) || !Number.isFinite(qty)) {
      return res.status(400).json({ error: "invalid payload" });
    }
    upsertCartItem(cartId, productId, qty);
    const items = listCartItems(cartId);
    return res.status(200).json({ items });
  }

  if (req.method === "DELETE") {
    const productIdRaw = req.body?.productId;
    if (productIdRaw === undefined || productIdRaw === null) {
      clearCart(cartId);
    } else {
      const productId = Number(productIdRaw);
      if (!Number.isFinite(productId)) return res.status(400).json({ error: "invalid productId" });
      upsertCartItem(cartId, productId, 0);
    }
    const items = listCartItems(cartId);
    return res.status(200).json({ items });
  }

  res.setHeader("Allow", ["GET", "PUT", "DELETE"]);
  return res.status(405).end();
}

