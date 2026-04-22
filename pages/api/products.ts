import type { NextApiRequest, NextApiResponse } from "next";
import { listProducts, sortProductListForDisplay } from "@/lib/products";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    const products = sortProductListForDisplay(listProducts());
    return res.status(200).json({ products });
  }

  res.setHeader("Allow", ["GET"]);
  return res.status(405).end();
}

