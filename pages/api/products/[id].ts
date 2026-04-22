import type { NextApiRequest, NextApiResponse } from "next";
import { getProductById } from "@/lib/products";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const raw = req.query.id;
  const id = Number(Array.isArray(raw) ? raw[0] : raw);
  if (!Number.isFinite(id)) {
    return res.status(400).json({ error: "invalid id" });
  }

  if (req.method === "GET") {
    const product = getProductById(id);
    if (!product) return res.status(404).json({ error: "not found" });
    return res.status(200).json({ product });
  }

  res.setHeader("Allow", ["GET"]);
  return res.status(405).end();
}

