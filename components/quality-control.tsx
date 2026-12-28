"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const QC_STEPS = [
	{
		title: "Careful Processing",
		desc: "Each batch is processed with attention to its method, so the character of the origin comes through in the cup.",
		img: "/icons/ferment.png",
	},
	{
		title: "Controlled Drying",
		desc: "Coffee is dried evenly and monitored to help keep it stable during storage and transit.",
		img: "/icons/sun.png",
	},
	{
		title: "Quality Evaluation",
		desc: "Beans are checked before shipment. Request a sample and cup the coffee yourself before you order.",
		img: "/icons/cupping.png",
	},
	{
		title: "Export-Ready Packing",
		desc: "Green beans are packed to protect them on the journey, with packaging options confirmed with your order.",
		img: "/icons/packing.png",
	},
];

export default function QualityControl() {
	const sectionRef = useRef<HTMLDivElement>(null);
	const trackRef = useRef<HTMLDivElement>(null);

	useGSAP(
		() => {
			const track = trackRef.current;
			if (!track) return;

			// Hitung jarak horizontal total: lebar track dikurangi lebar viewport
			const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);

			gsap.to(track, {
				x: getScrollAmount,
				ease: "none",
				scrollTrigger: {
					trigger: sectionRef.current,
					start: "top top",
					end: () => `+=${track.scrollWidth - window.innerWidth}`,
					pin: true,
					scrub: 1,
					invalidateOnRefresh: true, // hitung ulang saat resize
				},
			});
		},
		{ scope: sectionRef },
	);

	return (
		<section
			ref={sectionRef}
			id="qc-section"
			className="relative h-screen overflow-hidden bg-sage-dark text-[#e8e6df]"
		>
			<div className="flex h-full items-center">
				{/* Track horizontal: semua step dalam satu baris */}
				<div
					ref={trackRef}
					className="flex items-center gap-8 px-6 will-change-transform"
				>
					{/* Header di awal track */}
					<div className="flex w-screen shrink-0 flex-col justify-center px-6 md:w-[40vw]">
						<p className="mb-2 text-xs font-bold tracking-[0.25em] uppercase text-[#e8e6df]/70">
							Quality Control
						</p>
						<h2 className="font-display text-4xl font-semibold leading-tight text-[#e8e6df]">
							You Can Check, Lot by Lot
						</h2>
						<p className="mt-3 max-w-md text-sm leading-relaxed text-[#e8e6df]/60">
							Four stages from processing to shipment, designed to protect the
							flavor and consistency of your green coffee.
						</p>
					</div>

					{/* Setiap step QC: besar, satu per satu */}
					{QC_STEPS.map((step, i) => (
						<div
							key={step.title}
							className="flex w-screen shrink-0 flex-col items-center justify-center gap-8 px-12 md:flex-row md:w-[80vw] md:gap-16"
						>
							{/* Gambar besar */}
							<div className="flex h-48 w-48 shrink-0 items-center justify-center rounded-3xl border-2 border-[#c3c2a6]/40 bg-[#e8e6df]/10 md:h-64 md:w-64">
								<Image
									src={step.img}
									alt={step.title}
									width={120}
									height={120}
									className="h-28 w-28 md:h-40 md:w-40"
								/>
							</div>

							{/* Teks penjelasan */}
							<div className="max-w-lg text-center md:text-left">
								<span className="text-xs font-bold uppercase tracking-widest text-[#c3c2a6]">
									Step {String(i + 1).padStart(2, "0")}
								</span>
								<h3 className="mt-2 font-display text-3xl font-semibold text-[#e8e6df] md:text-4xl">
									{step.title}
								</h3>
								<p className="mt-4 text-base leading-relaxed text-[#e8e6df]/65">
									{step.desc}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
