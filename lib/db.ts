import fs from "fs";
import path from "path";
import Database from "better-sqlite3";

const dataDir = path.join(process.cwd(), "data");
const dbPath = path.join(dataDir, "shop.db");

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!db) {
    db = new Database(dbPath);
    db.exec(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description_html TEXT NOT NULL DEFAULT '',
        price_cents INTEGER NOT NULL,
        currency TEXT NOT NULL DEFAULT 'PLN',
        image_url TEXT,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS orders (
        id TEXT PRIMARY KEY,
        email TEXT NOT NULL,
        total_cents INTEGER NOT NULL,
        currency TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS carts (
        id TEXT PRIMARY KEY,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS cart_items (
        cart_id TEXT NOT NULL,
        product_id INTEGER NOT NULL,
        qty INTEGER NOT NULL,
        PRIMARY KEY (cart_id, product_id),
        FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE,
        FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
      );
    `);
    const count = db.prepare("SELECT COUNT(*) as c FROM products").get() as { c: number };
    if (count.c === 0) {
      const insert = db.prepare(
        `INSERT INTO products (name, description_html, price_cents, currency, image_url, created_at) VALUES (?, ?, ?, ?, ?, ?)`
      );
      const now = new Date().toISOString();
      insert.run(
        "Kawa Ethiopia Yirgacheffe 250g",
        "Jasno palona, cytrusowa. Opis ma <b>HTML</b> (TRAINING: XSS w podglądzie).",
        4599,
        "PLN",
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
        now
      );
      insert.run(
        "Zestaw filtrów V60 (100 szt.)",
        "Papierowe filtry do dripa. <i>Prosty</i> produkt do testów koszyka.",
        2199,
        "PLN",
        "https://images.unsplash.com/photo-1521302200778-33500795e128?auto=format&fit=crop&w=1200&q=80",
        now
      );
      insert.run(
        "Młynek ręczny (budżetowy)",
        "Nierówne mielenie, ale działa. Idealny do ćwiczeń z UI i walidacji checkoutu.",
        12999,
        "PLN",
        "https://images.unsplash.com/photo-1517701550927-30cf4ba1f98a?auto=format&fit=crop&w=1200&q=80",
        now
      );
    }

    // Backfill existing local DBs created before image support in seed.
    db.prepare("UPDATE products SET image_url = ? WHERE id = 1 AND (image_url IS NULL OR image_url = '')")
      .run("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80");
    db.prepare("UPDATE products SET image_url = ? WHERE id = 2 AND (image_url IS NULL OR image_url = '')")
      .run("https://images.unsplash.com/photo-1521302200778-33500795e128?auto=format&fit=crop&w=1200&q=80");
    db.prepare("UPDATE products SET image_url = ? WHERE id = 3 AND (image_url IS NULL OR image_url = '')")
      .run("https://images.unsplash.com/photo-1517701550927-30cf4ba1f98a?auto=format&fit=crop&w=1200&q=80");
  }
  return db;
}
