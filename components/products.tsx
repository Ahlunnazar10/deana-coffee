"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { products } from "../lib/data";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function OurCatalog() {
	const sectionRef = useRef<HTMLElement>(null);
	const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

	useGSAP(
		() => {
			const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
			if (cards.length === 0) return;

			// Set state awal: semua kartu tersembunyi
			gsap.set(cards, { autoAlpha: 0, y: 80 });

			cards.forEach((card, i) => {
				// --- Animasi masuk: kartu muncul saat masuk viewport ---
				ScrollTrigger.create({
					trigger: card,
					start: "top 80%",
					end: "bottom 20%",
					onEnter: () => {
						gsap.to(card, {
							autoAlpha: 1,
							y: 0,
							duration: 0.8,
							ease: "power3.out",
							overwrite: true,
						});
					},
					onLeaveBack: () => {
						// Saat scroll ke atas, kartu menghilang kembali
						gsap.to(card, {
							autoAlpha: 0,
							y: 80,
							duration: 0.6,
							ease: "power2.in",
							overwrite: true,
						});
					},
				});

				// --- Animasi keluar: kartu menghilang saat kartu berikutnya muncul ---
				if (i < cards.length - 1) {
					ScrollTrigger.create({
						trigger: cards[i + 1],
						start: "top 80%",
						onEnter: () => {
							gsap.to(card, {
								autoAlpha: 0,
								y: -80,
								duration: 0.6,
								ease: "power2.in",
								overwrite: true,
							});
						},
						onLeaveBack: () => {
							// Saat scroll ke atas, kartu muncul kembali
							gsap.to(card, {
								autoAlpha: 1,
								y: 0,
								duration: 0.8,
								ease: "power3.out",
								overwrite: true,
							});
						},
					});
				}
			});
		},
		{ scope: sectionRef },
	);

	return (
		<section ref={sectionRef} className="relative bg-cream">
			{/* Header */}
			<div className="mx-auto max-w-7xl px-6 pt-24 pb-12">
				<div className="mx-auto max-w-3xl text-center">
					<p className="mb-2 text-xs font-bold tracking-[0.25em] text-sage uppercase">
						Our Catalog
					</p>
					<h2 className="font-display text-4xl font-bold text-sage sm:text-5xl">
						Four origins, four stories
					</h2>
					<p className="mt-4 text-muted">
						Every lot ships with a cupping report, moisture reading, and full
						traceability documentation.
					</p>
				</div>
			</div>

			{/* Kartu Produk — satu per satu, bukan menumpuk */}
			<div className="mx-auto max-w-5xl px-6 pb-24">
				{products.map((p, i) => (
					<div
						key={p.slug}
						ref={(el) => {
							cardsRef.current[i] = el;
						}}
						className="mb-8"
					>
						<Link
							href={`/products/${p.slug}`}
							className="group block overflow-hidden rounded-[2rem] bg-sage-dark shadow-2xl"
						>
							<div className="grid md:grid-cols-2">
								{/* Gambar besar */}
								<div className="relative aspect-square md:aspect-auto md:min-h-[60vh]">
									<Image
										src={p.images[0]}
										alt={p.name}
										fill
										sizes="(max-width: 768px) 100vw, 50vw"
										className="object-cover transition-transform duration-700 group-hover:scale-105"
									/>
									<div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent md:bg-gradient-to-r" />
								</div>

								{/* Konten */}
								<div className="flex flex-col justify-center p-8 text-cream md:p-12">
									<span className="text-xs font-bold uppercase tracking-widest text-[#c3c2a6]">
										{p.category} · {p.origin}
									</span>
									<h3 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">
										{p.name}
									</h3>
									<p className="mt-4 text-sm leading-relaxed text-cream/70">
										{p.description.slice(0, 160)}...
									</p>

									<div className="mt-6 grid grid-cols-2 gap-3 text-xs">
										{p.specifications.slice(0, 4).map((spec) => (
											<div key={spec.key} className="rounded-lg bg-cream/5 p-3">
												<p className="text-[10px] uppercase tracking-wider text-[#c3c2a6]">
													{spec.key}
												</p>
												<p className="mt-1 font-semibold text-cream">
													{spec.value}
												</p>
											</div>
										))}
									</div>

									<span className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#c3c2a6] transition-transform group-hover:translate-x-1">
										View Details <ArrowRight className="h-4 w-4" />
									</span>
								</div>
							</div>
						</Link>
					</div>
				))}
			</div>
		</section>
	);
}
