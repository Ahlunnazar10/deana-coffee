"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { products } from "../../lib/data";
import { Badge } from "../../components/ui";

export default function ProductsPage() {
	return (
		<div className="relative min-h-screen pt-18 bg-cream">
			{/* Background Pattern — BEHIND content */}
			<div className="pointer-events-none fixed inset-0 z-0 opacity-[0.15]">
				<img
					className="object-contain"
					src="/images/coffee-bean-vector.png"
					alt="Coffee Beans"
				/>
			</div>

			<div className="relative z-10 mx-auto max-w-7xl px-6 py-10">
				{/* Header */}
				<div className="mb-10 text-center">
					<h1 className="mb-3 font-display text-4xl font-bold text-sage md:text-5xl">
						Product Catalog
					</h1>
					<p className="mx-auto max-w-5xl text-xl leading-relaxed text-muted">
						Explore our collection of Indonesian specialty coffees, from the
						highlands of Java to Sumatra
					</p>
				</div>

				{/* Product Grid — 2 columns, large cards */}
				<div className="grid gap-6 md:grid-cols-2">
					{products.map((product) => (
						<Link
							key={product.slug}
							href={`/products/${product.slug}`}
							className="group block overflow-hidden rounded-3xl border border-cream-deep bg-background shadow-md transition-all duration-500 hover:-translate-y-2 hover:border-sage/40 hover:shadow-2xl"
						>
							{/* Large Image */}
							<div className="relative h-70 overflow-hidden">
								<Image
									src={product.images[0]}
									alt={product.name}
									fill
									sizes="(max-width: 768px) 100vw, 50vw"
									className="object-cover transition-transform duration-700 group-hover:scale-110"
								/>
								<div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
								<div className="absolute top-6 left-6">
									<Badge className="text-base">{product.category}</Badge>
								</div>
							</div>

							{/* Content */}
							<div className="flex flex-col p-8">
								<p className="mb-2 text-sm font-bold uppercase tracking-widest text-sage">
									{product.origin}
								</p>
								<h2 className="mb-4 font-display text-3xl font-bold text-sage">
									{product.name}
								</h2>
								<p className="mb-6 leading-relaxed text-muted">
									{product.description}
								</p>

								{/* CTA */}
								<div className="flex items-center justify-between border-t border-cream-deep pt-5">
									<span className="text-sm font-medium text-muted">
										FOB Indonesia
									</span>
									<span className="flex items-center gap-2 font-semibold text-sage transition-all duration-300 group-hover:translate-x-2">
										View Details
										<ArrowRight className="h-5 w-5" />
									</span>
								</div>
							</div>
						</Link>
					))}
				</div>
			</div>
		</div>
	);
}
