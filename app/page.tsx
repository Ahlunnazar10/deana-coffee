"use client";
import HeroSlider from "../components/hero-slider";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown, Star } from "lucide-react";
import { products, testimonials, complianceDocs } from "../lib/data";
import { Badge, Reveal, SectionTitle, btn } from "../components/ui";
import ProductCard from "../components/product-card";
import FarmStoryboard from "../components/farm-storyboard";
import QualityControl from "../components/quality-control";
import ExportReadiness from "../components/export-readiness";
import Products from "../components/products";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { waHref } from "../lib/wa";

export default function Home() {
	return (
		<>
			<HeroSlider />
			<Marquee />
			<div>
				<FarmStoryboard />
			</div>
			<About />
			<div>
				<Products />
			</div>
			<div>
				<QualityControl />
			</div>
			<div>
				<ExportReadiness />
			</div>
			<Testimonials />
			<FAQ />
			<SampleRequest />
		</>
	);
}

function Marquee() {
	const items = [
		"Single Origin",
		"SCA 84+",
		"Traceable",
		"EXW / FOB / CIF / DAP / CFR",
		"Air / Sea Shipping",
		"GrainPro / Jute Bag",
		"LCL / FCL",
		"100 kg MOQ Specialty Arabica",
		"1 kg MOQ Arabica Wild Luwak",
		"1 ton MOQ Robusta",
	];
	return (
		<div className="marquee-mask overflow-hidden border-y border-cream-deep bg-cream py-5">
			<div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
				{[...items, ...items].map((t, i) => (
					<span
						key={`${t}-${i}`}
						className="flex items-center gap-10 text-sm font-bold tracking-widest text-muted uppercase"
					>
						{t}
						<img
							src="/icons/coffee-beans.png"
							className="h-6"
							alt="Coffee Beans"
						/>
					</span>
				))}
			</div>
		</div>
	);
}
function About() {
	return (
		<section
			id="about"
			className="relative min-h-screen flex flex-col justify-center mx-auto max-w-7xl px-6 py-24"
		>
			{/* Parallax Background */}
			<div
				className="fixed inset-0 -z-10 opacity-40"
				style={{
					backgroundImage: "url('/images/home/about-bg.png')",
					backgroundSize: "cover",
					backgroundPosition: "center",
					backgroundAttachment: "fixed",
					backgroundRepeat: "no-repeat",
				}}
			/>
			<div
				className="fixed inset-0 -z-10 bg-cream/80"
				style={{ backdropFilter: "blur(2px)" }}
			/>
			<div className="grid items-center gap-16 lg:grid-cols-2">
				<Reveal>
					<div className="relative aspect-6/5 overflow-hidden rounded-[2.5rem]">
						<Image
							src="https://images.pexels.com/photos/38412662/pexels-photo-38412662.jpeg?auto=compress&cs=tinysrgb&w=1200"
							alt="Coffee farm in Indonesia"
							fill
							sizes="(max-width: 1024px) 100vw, 50vw"
							className="object-cover"
						/>
					</div>
				</Reveal>
				<Reveal delay={0.1}>
					<SectionTitle
						eyebrow="About Us"
						title="PT Deana Kaia Nusantara"
						sub="A licensed coffee bean exporter from Indonesia registered with the NIB.  We specialize in Java Preanger Arabica, Gayo Arabica, and the rare Wild Luwak Gayo. Each carefully selected for distinctive character and traceable origin.

"
					/>
					<div className="grid grid-cols-3 gap-4">
						{(
							[
								{ n: "4", l: "Origins" },
								{ n: "140+", l: "Farmers" },
								{ n: "8 MT", l: "Monthly Cap." },
							] as const
						).map((s) => (
							<div
								key={s.l}
								className="rounded-2xl border border-cream-deep bg-background p-5 text-center"
							>
								<p className="font-display text-3xl text-sage">{s.n}</p>
								<p className="mt-1 text-xs font-medium tracking-wide text-muted uppercase">
									{s.l}
								</p>
							</div>
						))}
					</div>
					<div className="mt-8 flex flex-wrap gap-3">
						{[
							"NIB Licensed",
							"Certificate of Origin (COO)",
							"Single Origin",
							"B2B Exporter",
						].map((c) => (
							<Badge key={c}>{c}</Badge>
						))}
					</div>
				</Reveal>
			</div>
		</section>
	);
}
function BestSellers() {
	const bestSellers = products.filter((p) => p.featured);
	return (
		<section className="bg-cream min-h-screen flex flex-col justify-center py-10">
			<div className="mx-auto max-w-8xl px-6">
				<div className="mx-auto max-w-4xl text-center">
					<p className="mb-2 text-xs font-bold tracking-[0.25em] text-sage uppercase">
						Best Sellers
					</p>
					<h2 className="font-display text-3xl leading-tight sm:text-4xl">
						Our most requested origins
					</h2>
					<p className="mt-2 text-sm text-muted">
						Java Preanger and Wild Luwak — the two lots our international buyers
						order first.
					</p>
				</div>
				<div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-2 max-w-4xl mx-auto">
					{bestSellers.map((p, i) => (
						<ProductCard key={p.slug} product={p} index={i} featured={true} />
					))}
				</div>
			</div>
		</section>
	);
}

function ProductsPreview() {
	return (
		<section className="bg-cream min-h-screen flex flex-col justify-center py-10">
			<div className="mx-auto max-w-7xl px-6">
				<p className="mb-2 text-xs font-bold tracking-[0.25em] text-sage uppercase">
					Our Catalog
				</p>
				<h2 className="font-display text-3xl leading-tight sm:text-4xl">
					Four origins, four stories
				</h2>
				<p className="mt-2 text-sm text-muted">
					Every lot ships with a cupping report, moisture reading, and full
					traceability documentation.
				</p>
				<div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
					{products.map((p, i) => (
						<ProductCard key={p.slug} product={p} index={i} featured={false} />
					))}
				</div>
				<div className="mt-6 text-center">
					<Link
						href="/products"
						className="inline-flex items-center gap-2 rounded-full bg-sage px-8 py-3 text-sm font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-sage-dark hover:shadow-lg"
					>
						View Full Catalog
						<ArrowRight className="h-4 w-4" />
					</Link>
				</div>
			</div>
		</section>
	);
}

function FAQ() {
	const faqs = [
		{
			q: "Which Indonesian green coffees do you offer?",
			a: "We offer Java Preanger Arabica, Aceh Gayo Arabica, Wild Luwak Gayo Arabica and Temanggung Robusta.",
		},
		{
			q: "Where does your coffee come from?",
			a: "Our coffee comes from the Preanger highlands of West Java, Aceh Gayo in Sumatra and Temanggung in Central Java.",
		},
		{
			q: "Which processing methods are available?",
			a: "Options include natural, honey, semi-washed and fully washed. Availability varies by origin and lot, so please ask us about the coffee you want.",
		},
		{
			q: "Can I request a sample before ordering?",
			a: "Yes. Send us your preferred origin, process and destination country, and we will confirm availability, sample size and shipping cost.",
		},
		{
			q: "What is your MOQ for the first order?",
			a: "MOQ depends on the origin, process and shipping method. Tell us the volume you need and we will confirm the options in our quotation.",
		},
		{
			q: "How can I trace the coffee's origin?",
			a: "We work closely with local farmers and keep origin information from farm to shipment. Ask us for the details of the lot you are considering.",
		},
		{
			q: "Which shipping terms do you offer?",
			a: "We discuss FOB and CIF terms, with LCL or FCL shipments depending on your volume and destination.",
		},
		{
			q: "Which export documents can you provide?",
			a: "Typically a commercial invoice, packing list, bill of lading, certificate of origin and phytosanitary certificate. Requirements vary by destination, so we confirm them before shipment.",
		},
		{
			q: "How is your Wild Luwak coffee collected?",
			a: "It is sourced in Sumatra from natural forests, without caging or harming animals. Contact us for lot details and availability.",
		},
		{
			q: "How do I get a quotation?",
			a: "Email info@deanacoffee.com or use our inquiry form with your preferred coffee, volume, destination port and timeline.",
		},
	];
	return (
		<section className="min-h-screen flex flex-col justify-center mx-auto max-w-2xl px-6 py-24">
			<SectionTitle eyebrow="FAQ" title="Common questions" />
			<div className="flex flex-col gap-4 min-w-2xl">
				{faqs.map((f) => (
					<details
						key={f.q}
						className="group rounded-2xl border border-cream-deep bg-background p-6 open:bg-cream"
					>
						<summary className="flex cursor-pointer items-center justify-between gap-4 text-sm text-sage font-bold list-none">
							{f.q}
							<ChevronDown className="h-5 w-5 shrink-0 text-sage transition-transform group-open:rotate-180" />
						</summary>
						<p className="mt-4 text-sm leading-relaxed text-muted">{f.a}</p>
					</details>
				))}
			</div>
		</section>
	);
}

function Testimonials() {
	const [current, setCurrent] = useState(0);
	const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

	const startTimer = () => {
		timerRef.current = setInterval(() => {
			setCurrent((prev) => (prev + 1) % testimonials.length);
		}, 5000);
	};

	useEffect(() => {
		startTimer();
		return () => {
			if (timerRef.current) clearInterval(timerRef.current);
		};
	}, []);

	const toggleTimer = (playing: boolean) => {
		if (playing) {
			startTimer();
		} else {
			if (timerRef.current) clearInterval(timerRef.current);
		}
	};

	return (
		<section className="bg-sage-dark min-h-screen flex flex-col justify-center text-[#e8e6df]">
			<div className="mx-auto max-w-7xl px-6 w-full">
				{/* Decorative quote mark */}
				<div className="mb-3 flex items-center gap-4">
					<p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c3c2a6]">
						What Our Customers Say
					</p>
				</div>
				<div className="grid items-center gap-0 lg:grid-cols-2">
					{/* Left: Rating & Brand */}
					<div>
						<p className="text-xl font-bold tracking-[0.25em] uppercase text-[#c3c2a6]">
							Google Rating
						</p>
						<div className="flex items-baseline gap-2">
							<span className="font-display text-[110px] font-bold text-[#e8e6df]">
								4.8
							</span>
							<div className="flex gap-0.5">
								{[...Array(5)].map((_, i) => (
									<Star
										key={i}
										className={`h-8 w-8 ${
											i < 4
												? "fill-yellow-400 text-yellow-400"
												: "text-[#c3c2a6]/40"
										}`}
									/>
								))}
							</div>
						</div>
						<p className=" text-xl text-[#c3c2a6]/70">5 reviews</p>
					</div>

					{/* Right: Slider */}
					<div className="relative min-h-70">
						<AnimatePresence mode="wait">
							<motion.div
								key={current}
								initial={{ opacity: 0, x: 20 }}
								animate={{ opacity: 1, x: 0 }}
								exit={{ opacity: 0, x: -20 }}
								transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
								className="rounded-3xl border border-[#c3c2a6]/20 bg-[#e8e6df]/5 p-8 backdrop-blur-sm"
								onMouseEnter={() => toggleTimer(false)}
								onMouseLeave={() => toggleTimer(true)}
							>
								<p className="font-display text-2xl leading-snug text-[#e8e6df] sm:text-3xl">
									"{testimonials[current].quote}"
								</p>
								<div className="mt-8 flex items-center gap-3">
									<Image
										src={testimonials[current].logo}
										alt={`${testimonials[current].company} logo`}
										width={44}
										height={44}
										className="rounded-full ring-2 ring-[#c3c2a6]/30"
									/>
									<div>
										<p className="text-sm font-bold text-[#e8e6df]">
											{testimonials[current].name}
										</p>
										<p className="text-xs text-[#c3c2a6]/70">
											{testimonials[current].company} ·{" "}
											{testimonials[current].country}
										</p>
									</div>
								</div>
							</motion.div>
						</AnimatePresence>

						{/* Dots */}
						<div className="mt-6 flex justify-end gap-2">
							{testimonials.map((_, i) => (
								<button
									key={i}
									onClick={() => {
										setCurrent(i);
										toggleTimer(false);
										setTimeout(() => toggleTimer(true), 6000);
									}}
									className={`h-2.5 rounded-full transition-all duration-300 ${
										i === current
											? "w-8 bg-[#c3c2a6]"
											: "w-2.5 bg-[#c3c2a6]/30 hover:bg-[#c3c2a6]/60"
									}`}
									aria-label={`Go to review ${i + 1}`}
								/>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
function SampleRequest() {
	return (
		<section className="mx-auto px-6 py-24">
			<Reveal>
				<div className="relative overflow-hidden min-w-4xl rounded-[2.5rem]">
					{/* Background image */}
					<div
						className="absolute inset-0"
						style={{
							backgroundImage: "url('/images/coffee-bean-bg.jpg')",
							backgroundSize: "cover",
							backgroundPosition: "center",
						}}
					/>
					{/* Dark overlay for readability */}
					<div className="absolute inset-0 bg-sage-dark/80" />
					{/* Content */}
					<div className="relative z-10 p-12 text-center sm:p-16">
						<p className="mb-3 text-xs font-bold tracking-[0.25em] uppercase text-[#c3c2a6]">
							Start With a Sample
						</p>
						<h2 className="font-display text-4xl font-bold text-cream">
							Taste before you commit
						</h2>
						<p className="mx-auto mt-4 max-w-xl text-base text-cream/80">
							Request 200–500 g green samples from any lot. Ship worldwide via
							DHL or FedEx within 3–5 working days. No obligation, just great
							coffee in your cup.
						</p>
						<div className="mt-8 flex flex-wrap justify-center gap-4">
							<Link href="/inquiry" className={btn.primary}>
								Submit Sample Request <ArrowRight className="h-4 w-4" />
							</Link>
							<a
								href={waHref()}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-7 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
							>
								<img
									src="/icons/wa.svg"
									alt="WhatsApp icon"
									className="h-6 w-6 text-white"
								/>{" "}
								Chat on WhatsApp
							</a>
						</div>
					</div>
				</div>
			</Reveal>
		</section>
	);
}
