"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal, SectionTitle } from "../components/ui"; // sesuaikan path
import { complianceDocs } from "../lib/data"; // sesuaikan path

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ExportReadiness() {
	const sectionRef = useRef<HTMLElement>(null);
	const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

	useGSAP(
		() => {
			// --- 1. ScrollTrigger.batch() + Stagger ---
			// Set state awal: kartu tersembunyi dan sedikit bergeser ke bawah
			gsap.set(".export-card", { autoAlpha: 0, y: 50 });

			ScrollTrigger.batch(".export-card", {
				start: "top 85%", // animasi mulai saat 15% kartu terlihat
				once: true, // hanya animasi sekali, tidak reverse saat scroll ke atas
				onEnter: (batch) =>
					gsap.to(batch, {
						autoAlpha: 1,
						y: 0,
						stagger: 0.12, // jeda 120ms antar kartu, ritme yang enak [citation:8]
						duration: 0.7,
						ease: "power3.out",
						overwrite: true,
					}),
			});

			// --- 2. Hover Tilt 3D Ringan ---
			// Guard untuk perangkat sentuh: skip tilt jika tidak ada kursor presisi
			const isTouch = window.matchMedia("(pointer: coarse)").matches;
			if (isTouch) return;

			const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];

			cards.forEach((card) => {
				const onMouseMove = (e: MouseEvent) => {
					const rect = card.getBoundingClientRect();
					// Hitung posisi relatif kursor terhadap pusat kartu (0-1)
					const px = (e.clientX - rect.left) / rect.width;
					const py = (e.clientY - rect.top) / rect.height;

					// Map ke sudut rotasi: -8° hingga +8° (ringan, tidak berlebihan)
					const rotateY = (px - 0.5) * 16; // kiri/kanan
					const rotateX = (0.5 - py) * 16; // atas/bawah

					gsap.to(card, {
						rotateX,
						rotateY,
						transformPerspective: 800, // kedalaman perspektif
						transformOrigin: "50% 50%",
						duration: 0.4,
						ease: "power2.out",
						overwrite: "auto",
					});
				};

				const onMouseLeave = () => {
					gsap.to(card, {
						rotateX: 0,
						rotateY: 0,
						duration: 0.6,
						ease: "power3.out",
						overwrite: "auto",
					});
				};

				card.addEventListener("mousemove", onMouseMove);
				card.addEventListener("mouseleave", onMouseLeave);

				// Cleanup listener saat komponen unmount
				return () => {
					card.removeEventListener("mousemove", onMouseMove);
					card.removeEventListener("mouseleave", onMouseLeave);
				};
			});
		},
		{ scope: sectionRef },
	);

	return (
		<section
			ref={sectionRef}
			className="min-h-screen flex flex-col justify-center mx-auto max-w-7xl px-6 py-24"
		>
			<SectionTitle
				eyebrow="Export Readiness"
				title="Everything customs clearance needs"
				sub="We handle documentation so your shipment clears without delays."
			/>
			<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{complianceDocs.map((d, i) => (
					<div
						key={d.name}
						ref={(el) => {
							cardsRef.current[i] = el;
						}}
						className="export-card flex gap-4 rounded-2xl border border-cream-deep bg-background p-8 min-h-40 will-change-transform"
						style={{ transformStyle: "preserve-3d" }} // penting untuk efek 3D
					>
						<div>
							<h3 className="text-base font-bold text-sage">{d.name}</h3>
							<p className="mt-1 text-sm leading-relaxed text-muted">
								{d.desc}
							</p>
						</div>
					</div>
				))}
			</div>
		</section>
	);
}
