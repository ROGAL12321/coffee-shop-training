import type { ReactNode } from "react";
import Link from "next/link";

// Celowy prop drilling: `userName` i `accentColor` są przekazywane w głąb bez sensownej granicy.
export function AppShell(props: {
  children: ReactNode;
  userName: string;
  accentColor: string;
  cartCount?: number;
}) {
  const { children, userName, accentColor, cartCount } = props;
  return (
    <div style={{ minHeight: "100vh" }}>
      <header
        style={{
          padding: "16px 20px",
          borderBottom: "1px solid #e2e8f0",
          background: "rgba(255,255,255,0.75)",
          backdropFilter: "blur(10px)",
        }}
      >
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline" }}>
            <h1 style={{ margin: 0, fontSize: 20, color: accentColor }}>
              Demo Coffee Shop
            </h1>
            <nav style={{ display: "flex", gap: 12, alignItems: "baseline" }}>
              <Link href="/" className="nav-link">
                Produkty
              </Link>
              <Link href="/cart" className="nav-link">
                Koszyk{typeof cartCount === "number" ? ` (${cartCount})` : ""}
              </Link>
            </nav>
          </div>
          <p style={{ margin: "6px 0 0", color: "#64748b", fontSize: 14 }}>
            Legacy Next.js (Pages Router) — repo szkoleniowe · Viewer: {userName}
          </p>
        </div>
      </header>
      <main style={{ maxWidth: 960, margin: "0 auto", padding: 20 }}>{children}</main>
    </div>
  );
}
