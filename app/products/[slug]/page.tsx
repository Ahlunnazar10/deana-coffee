import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import type { Metadata } from "next";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { notFound } from "next/navigation";
import { products } from "../../../lib/data";
import { Badge, Reveal } from "../../../components/ui";
import { waHref } from "../../../lib/wa";

export function generateStaticParams() {
	return products.map((p) => ({ slug: p.slug }));
}

function ProductDetailContent({ slug }: { slug: string }) {
	const product = products.find((p) => p.slug === slug);
	if (!product) notFound();

	const others = products.filter((p) => p.slug !== product.slug).slice(0, 3);
	const wa = waHref(
		`Hello, I am interested in ${product.name}. Could I request a FOB Indonesia quotation?`,
	);

	return (
		<>
			{/* Bento Grid Gallery — Full Width */}
			<section className="relative w-full">
				<div className="grid grid-cols-4 gap-2 md:gap-3">
					{/* Main large image - spans 2 cols, 2 rows */}
					<div className="relative col-span-4 aspect-[21/9] overflow-hidden md:col-span-2 md:row-span-2 md:aspect-auto">
						<Image
							src={product.images[0]}
							alt={product.name}
							fill
							priority
							sizes="(max-width: 768px) 100vw, 50vw"
							className="object-cover"
						/>
					</div>

					{/* Secondary images - 2 cols on mobile, stack on desktop right side */}
					{product.images.slice(1, 5).map((src, i) => (
						<div
							key={i}
							className="relative col-span-2 aspect-video overflow-hidden md:col-span-1 md:aspect-square"
						>
							<Image
								src={src}
								alt={`${product.name} ${i + 2}`}
								fill
								sizes="(max-width: 768px) 50vw, 25vw"
								className="object-cover"
							/>
						</div>
					))}

					{/* Fill remaining slots if less than 5 images */}
					{Array.from({ length: Math.max(0, 5 - product.images.length) }).map(
						(_, i) => (
							<div
								key={`fill-${i}`}
								className="relative col-span-2 aspect-video overflow-hidden bg-cream md:col-span-1 md:aspect-square"
							>
								<div className="flex h-full items-center justify-center">
									<span className="text-xs text-muted">Deana Coffee</span>
								</div>
							</div>
						),
					)}
				</div>
			</section>

			{/* Breadcrumb + Header */}
			<section className="mx-auto max-w-5xl px-6 py-12">
				<Link
					href="/products"
					className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-sage"
				>
					<ArrowLeft className="h-4 w-4" /> Back to catalog
				</Link>

				<Reveal>
					<Badge>{product.category}</Badge>
					<h1 className="mt-4 font-display text-4xl font-bold text-sage sm:text-5xl">
						{product.name}
					</h1>
					<p className="mt-2 text-sm font-semibold uppercase tracking-widest text-muted">
						{product.origin}
					</p>
					<p className="mt-5 text-lg leading-relaxed text-muted">
						{product.description}
					</p>
				</Reveal>
			</section>

			{/* Origin Story */}
			<section className="bg-cream py-16">
				<div className="mx-auto max-w-5xl px-6">
					<Reveal>
						<h2 className="mb-6 font-display text-3xl font-bold text-sage">
							Origin Story
						</h2>
						<div className="space-y-5 text-base leading-relaxed text-foreground">
							{product.originStory.split("\n\n").map((paragraph, i) => (
								<p key={i}>{paragraph}</p>
							))}
						</div>
					</Reveal>
				</div>
			</section>

			{/* Specifications Table */}
			<section className="mx-auto max-w-7xl px-6 py-16">
				<Reveal>
					<h2 className="mb-8 font-display text-3xl font-bold text-sage">
						Full Specifications
					</h2>
					<div className="overflow-hidden rounded-2xl border border-cream-deep shadow-md">
						<table className="w-full">
							<tbody>
								{product.specifications.map((spec, i) => (
									<tr
										key={spec.key}
										className={i % 2 === 0 ? "bg-background" : "bg-cream"}
									>
										<td className="px-6 py-4 text-sm font-bold text-sage md:w-50">
											{spec.key}
										</td>
										<td className="px-6 py-4 text-sm text-foreground">
											{spec.value}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</Reveal>
			</section>

			{/* CTA Section - WhatsApp Prominent */}
			<section className="bg-sage py-16">
				<div className="mx-auto max-w-3xl px-6 text-center">
					<Reveal>
						<h2 className="mb-3 font-display text-3xl font-bold text-white">
							Interested in {product.name}?
						</h2>
						<p className="mb-2 text-lg text-white/90">
							Pricing and quotations available upon request
						</p>
						<p className="mb-8 text-sm font-medium text-white/80">
							FOB Indonesia · Minimum order applies
						</p>
						<a
							href={wa}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-3 rounded-full bg-whatsapp px-8 py-4 text-lg font-bold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:bg-whatsapp/90 hover:shadow-2xl"
						>
							<img className="h-8 w-8" src="/icons/wa.svg" alt="WA" />
							Chat on WhatsApp for a Quotation
						</a>
					</Reveal>
				</div>
			</section>

			{/* Related Products */}
			<section className="mx-auto max-w-7xl px-6 py-16">
				<h2 className="mb-8 font-display text-3xl font-bold text-sage">
					Other Products
				</h2>
				<div className="grid gap-6 sm:grid-cols-3">
					{others.map((p, i) => (
						<Reveal key={p.slug} delay={i * 0.08}>
							<Link
								href={`/products/${p.slug}`}
								className="group flex flex-col overflow-hidden rounded-2xl border border-cream-deep transition-all hover:-translate-y-1 hover:shadow-lg"
							>
								<div className="relative aspect-video overflow-hidden">
									<Image
										src={p.images[0]}
										alt={p.name}
										fill
										sizes="(max-width: 640px) 100vw, 33vw"
										className="object-cover transition-transform duration-500 group-hover:scale-105"
									/>
								</div>
								<div className="flex flex-col p-5">
									<p className="text-xs font-semibold uppercase tracking-wide text-muted">
										{p.origin}
									</p>
									<p className="mt-2 font-display text-lg font-bold text-sage group-hover:text-sage-dark">
										{p.name}
									</p>
									<p className="mt-1 text-sm text-muted">FOB Indonesia</p>
								</div>
							</Link>
						</Reveal>
					))}
				</div>
			</section>
		</>
	);
}

export default async function ProductDetail({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	return (
		<Suspense
			fallback={
				<div className="py-40 text-center text-muted">Loading product…</div>
			}
		>
			<ProductDetailContent slug={slug} />
		</Suspense>
	);
}
