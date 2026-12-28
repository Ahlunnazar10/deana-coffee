"use client";

import Link from "next/link";
import { useEffect } from "react";
import { products } from "../../../lib/data";
import { PageHeader } from "../../../components/ui";
import { useAuth } from "../../../lib/auth";
import { useRouter } from "next/navigation";

export default function AdminProducts() {
  const router = useRouter();
  const { user, checked } = useAuth();

  useEffect(() => {
    if (checked && (!user || user.role !== "admin")) {
      router.replace("/login");
    }
  }, [checked, user, router]);

  if (!checked) return <div className="py-40 text-center text-muted">Loading…</div>;
  if (!user || user.role !== "admin") return null;

  return (
    <div>
      <PageHeader
        eyebrow="Product Management"
        title="Catalog"
        sub="List of active products. Prices are not shown publicly — buyers are directed to WhatsApp for a quotation."
      />
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="overflow-hidden rounded-3xl border border-cream-deep">
          {products.map((p, i) => (
            <div
              key={p.slug}
              className={`flex flex-wrap items-center gap-4 p-5 ${
                i % 2 ? "bg-background" : "bg-cream"
              }`}
            >
              <div className="flex-1">
                <Link
                  href={`/products/${p.slug}`}
                  className="font-semibold hover:text-sage"
                >
                  {p.name}
                </Link>
                <p className="text-xs text-muted">
                  {p.category} · {p.origin} · MOQ{" "}
                  {p.specifications.find((s) => s.key === "MOQ")?.value}
                </p>
              </div>
              <span className="rounded-full bg-cream-deep px-3 py-1 text-xs font-semibold text-muted">
                {p.featured ? "Featured" : "Active"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
