import type { NextApiRequest, NextApiResponse } from "next";
import { getDb } from "@/lib/db";
import type { Product } from "@/lib/types";

/**
 * TRAINING: celowo podatne na SQL injection — NIE wdrażać publicznie.
 * Używane wyłącznie do ćwiczeń audytu bezpieczeństwa (lokalna baza SQLite).
 *
 * Wektor: parametr `q` wstrzykiwany do zapytania przez konkatenację.
 * Naprawa: prepared statement + walidacja wejścia (patrz docs/TRAINER_ANSWERS.md).
 */
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).end();
  }

  const q = String(req.query.q ?? "");
  const db = getDb();

  const sql = `SELECT id, name, description_html, price_cents, currency, image_url, created_at FROM products WHERE name LIKE '%${q}%'`;
  const rows = db.prepare(sql).all() as Product[];

  return res.status(200).json({ products: rows, _trainingUnsafeSql: true });
}
