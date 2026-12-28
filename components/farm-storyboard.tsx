"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const STEPS = [
	{
		title: "Grown by Local Farmers",
		desc: "We work closely with farmers in West Java, Aceh Gayo and Temanggung, building partnerships that support responsible sourcing.",
	},
	{
		title: "Processed to Shape Flavor",
		desc: "Natural, honey, semi-washed or fully washed: each method gives the cup its own character. Choose what suits your roast.",
	},
	{
		title: "Checked for Consistency",
		desc: "Each batch is handled with care and quality-checked, so what arrives matches what you expect.",
	},
	{
		title: "Traced to Your Roastery",
		desc: "From farm to shipment, we keep origin information clear, giving you a story you can share with your customers.",
	},
];

export default function OurStory() {
	const sectionRef = useRef<HTMLDivElement>(null);
	const bgRef = useRef<HTMLDivElement>(null);
	const headingRef = useRef<HTMLHeadingElement>(null);
	const subRef = useRef<HTMLParagraphElement>(null);
	const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

	useGSAP(
		() => {
			// --- 1. Text Reveal per Kata untuk Heading ---
			const split = new SplitText(headingRef.current, { type: "words" });
			gsap.from(split.words, {
				opacity: 0,
				y: 40,
				rotationX: -90,
				stagger: 0.08,
				duration: 0.8,
				ease: "power4.out",
				scrollTrigger: {
					trigger: headingRef.current,
					start: "top 85%",
					toggleActions: "play none none reverse",
				},
			});

			// Sub-heading fade-in
			gsap.from(subRef.current, {
				opacity: 0,
				y: 20,
				duration: 0.8,
				delay: 0.5,
				scrollTrigger: {
					trigger: headingRef.current,
					start: "top 85%",
					toggleActions: "play none none reverse",
				},
			});

			// --- 2. Parallax Background ---
			gsap.to(bgRef.current, {
				yPercent: 30,
				ease: "none",
				scrollTrigger: {
					trigger: sectionRef.current,
					start: "top bottom",
					end: "bottom top",
					scrub: true,
				},
			});

			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: sectionRef.current,
					start: "top top",
					end: "+=300%",
					pin: true,
					scrub: 1,
					anticipatePin: 1,
					pinReparent: true, // ← penting jika ada transform di ancestor
					// pinSpacing: true (default, jangan diubah)
				},
			});

			// Sembunyikan semua step dulu
			gsap.set(stepRefs.current, { opacity: 0, y: 60 });

			// Setiap step muncul berurutan
			stepRefs.current.forEach((step, i) => {
				tl.to(
					step,
					{
						opacity: 1,
						y: 0,
						duration: 1,
						ease: "power2.out",
					},
					i * 1.2, // stagger manual via timeline position
				);
			});

			// Opsional: fade out step terakhir sebelum unpin
			tl.to({}, { duration: 0.5 });
		},
		{ scope: sectionRef },
	);

	return (
		<section
			ref={sectionRef}
			className="relative h-screen overflow-hidden  text-cream"
		>
			{/* Background Image dengan Parallax */}
			<div
				ref={bgRef}
				className="absolute inset-0 top-[-35%] h-[130%] w-full bg-cover bg-center"
				style={{
					backgroundImage:
						"url('https://static.wixstatic.com/media/a69c66_36d5bcc1f8ec4f8e831dc2439485e35b~mv2.jpg/v1/fill/w_640,h_400,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/a69c66_36d5bcc1f8ec4f8e831dc2439485e35b~mv2.jpg')", // ganti path Anda
				}}
			/>

			{/* Overlay gelap agar teks terbaca */}
			<div className="absolute inset-0 bg-sage-dark/60" />

			{/* Konten Utama: Grid 2 Kolom */}
			<div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6">
				<div className="grid w-full gap-16 lg:grid-cols-2">
					{/* KIRI: Header (di-pin bersama section) */}
					<div className="flex flex-col justify-center">
						<p className="mb-3 text-xs font-bold tracking-[0.25em] text-[#c3c2a6] uppercase">
							Our Story
						</p>
						<h2
							ref={headingRef}
							className="font-display text-4xl leading-tight font-bold text-cream sm:text-5xl lg:text-[54px]"
						>
							From farm to your Roastery
						</h2>
						<p
							ref={subRef}
							className="mt-6 max-w-md text-base leading-relaxed text-cream/70"
						>
							Great coffee starts with knowing where it comes from. Follow our
							beans from local farms to your roastery.
						</p>
					</div>

					{/* KANAN: Step yang muncul satu per satu */}
					<div className="relative flex items-center mt-16">
						<div className="w-full space-y-3">
							{STEPS.map((step, i) => (
								<div
									key={i}
									ref={(el) => {
										stepRefs.current[i] = el;
									}}
									className="rounded-2xl border border-[#c3c2a6]/20 bg-cream/5 p-4 backdrop-blur-xl"
								>
									<h3 className="font-display text-2xl font-semibold text-cream">
										{step.title}
									</h3>
									<p className="mt-3 text-sm leading-relaxed text-cream/65">
										{step.desc}
									</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
