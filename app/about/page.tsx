"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import {
	ArrowRight,
	Award,
	Certificate,
	MapPin,
	Leaf,
	AtSign,
	MessageCircle,
	Phone,
	ShieldCheck,
	Heart,
} from "lucide-react";
import { SectionTitle, btn } from "../../components/ui";
import { waHref } from "../../lib/wa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
	gsap.registerPlugin(ScrollTrigger);
}

const commitments = [
	{
		title: "Specialty Quality",
		desc: "Curated, specialty-grade Indonesian coffee that meets international roaster standards.",
	},
	{
		title: "Traceability",
		desc: "Every bean traced from farmer to your roastery. Lot records, cupping reports, and farm origin included.",
	},
	{
		title: "Sustainability",
		desc: "Responsible sourcing and long-term partnerships that support the communities who grow our coffee.",
	},
	{
		title: "Consistency",
		desc: "Reliable supply that meets global standards. Season after season, lot after lot.",
	},
];

const values = [
	{
		n: "01",
		title: "Integrity",
		desc: "Honest, transparent dealings. Trust is the foundation of every partnership we build.",
	},
	{
		n: "02",
		title: "Quality First",
		desc: "Specialty-grade Indonesian coffee that consistently meets international standards.",
	},
	{
		n: "03",
		title: "Traceability",
		desc: "Full transparency from farm to shipment. Every bean traceable to its origin and farmer.",
	},
	{
		n: "04",
		title: "Sustainability",
		desc: "Environmentally responsible practices and fair partnerships with local coffee communities.",
	},
	{
		n: "05",
		title: "Collaboration",
		desc: "We grow together with our farmers, partners, and buyers through open communication.",
	},
	{
		n: "06",
		title: "Customer Commitment",
		desc: "Buyers at the heart of everything we do. Reliable service and coffee they can count on.",
	},
];

export default function AboutPage() {
	const heroRef = useRef<HTMLDivElement>(null);
	const statsRef = useRef<HTMLDivElement>(null);
	const imageRef = useRef<HTMLDivElement>(null);
	const visionMissionRef = useRef<HTMLDivElement>(null);
	const commitmentsRef = useRef<HTMLDivElement>(null);
	const valuesRef = useRef<HTMLDivElement>(null);
	const ctaRef = useRef<HTMLDivElement>(null);
	const bgParallaxRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const ctx = gsap.context(() => {
			// Background parallax
			if (bgParallaxRef.current) {
				gsap.to(bgParallaxRef.current, {
					y: 200,
					ease: "none",
					scrollTrigger: {
						trigger: "body",
						start: "top top",
						end: "bottom top",
						scrub: 1.5,
					},
				});
			}

			// Hero content fade in + slide up
			if (heroRef.current) {
				gsap.from(heroRef.current.children, {
					opacity: 0,
					y: 60,
					duration: 1,
					stagger: 0.15,
					ease: "power3.out",
				});
			}

			// Image parallax
			if (imageRef.current) {
				gsap.to(imageRef.current, {
					y: -50,
					ease: "none",
					scrollTrigger: {
						trigger: imageRef.current,
						start: "top bottom",
						end: "bottom top",
						scrub: 1,
					},
				});
			}

			// Vision & Mission cards - fade in simple
			if (visionMissionRef.current) {
				const cards = visionMissionRef.current.querySelectorAll(".vm-card");
				gsap.fromTo(
					cards,
					{ opacity: 0, y: 20 },
					{
						opacity: 1,
						y: 0,
						duration: 0.4,
						stagger: 0.1,
						ease: "power1.out",
						scrollTrigger: {
							trigger: visionMissionRef.current,
							start: "top 80%",
						},
					},
				);
			}

			// Commitments grid - quick fade up
			if (commitmentsRef.current) {
				const cards =
					commitmentsRef.current.querySelectorAll(".commitment-card");
				gsap.fromTo(
					cards,
					{ opacity: 0, y: 15 },
					{
						opacity: 1,
						y: 0,
						duration: 0.3,
						stagger: 0.05,
						ease: "power1.out",
						scrollTrigger: {
							trigger: commitmentsRef.current,
							start: "top 80%",
						},
					},
				);
			}

			// Values grid - simple fade
			if (valuesRef.current) {
				const cards = valuesRef.current.querySelectorAll(".value-card");
				gsap.fromTo(
					cards,
					{ opacity: 0, y: 15 },
					{
						opacity: 1,
						y: 0,
						duration: 0.35,
						stagger: 0.04,
						ease: "power1.out",
						scrollTrigger: {
							trigger: valuesRef.current,
							start: "top 80%",
						},
					},
				);
			}

			// CTA section scale in
			if (ctaRef.current) {
				gsap.fromTo(
					ctaRef.current,
					{ scale: 0.95, opacity: 0 },
					{
						scale: 1,
						opacity: 1,
						duration: 1,
						ease: "power3.out",
						scrollTrigger: {
							trigger: ctaRef.current,
							start: "top 80%",
						},
					},
				);
			}
		});

		return () => ctx.revert();
	}, []);

	return (
		<div className="relative pt-18 overflow-hidden">
			{/* Parallax Background */}
			<div
				ref={bgParallaxRef}
				className="fixed inset-0 -z-10 pointer-events-none"
				style={{
					backgroundImage: "url('/images/coffe-white-bg.png')",
					backgroundSize: "cover",
					backgroundPosition: "center",
					opacity: 0.03,
				}}
			/>

			{/* Who we are */}
			<section className="mx-auto max-w-7xl px-6 py-20">
				<div className="grid gap-12 lg:grid-cols-2">
					<div ref={heroRef}>
						<SectionTitle
							eyebrow="Who We Are"
							title="Specialty. Traceable. Consistent."
							sub="We specialize in Java Preanger Arabica, Gayo Arabica, and the rare Wild Luwak Gayo. Each carefully selected for distinctive character and traceable origin."
						/>
						<p className="text-base leading-relaxed text-muted">
							We work closely with 140+ local farmers across Java and Sumatra to
							ensure sustainable practices, consistent quality, and full
							traceability from farm to shipment. Every bean is handled with
							precision to meet international standards and the expectations of
							specialty roasters worldwide.
						</p>
						<div ref={statsRef} className="mt-8 grid grid-cols-3 gap-4">
							{[
								{ n: "4", l: "Origins" },
								{ n: "140+", l: "Farmers" },
								{ n: "8 MT", l: "Monthly Cap." },
							].map((s) => (
								<div
									key={s.l}
									className="rounded-2xl border border-cream-deep bg-cream p-5 text-center transition-transform hover:scale-105"
								>
									<p className="font-display text-3xl text-sage">{s.n}</p>
									<p className="mt-1 text-xs font-medium tracking-wide text-muted uppercase">
										{s.l}
									</p>
								</div>
							))}
						</div>
					</div>
					<div>
						<div
							ref={imageRef}
							className="relative aspect-6/5 overflow-hidden rounded-[2.5rem]"
						>
							<Image
								src="https://images.pexels.com/photos/38412662/pexels-photo-38412662.jpeg?auto=compress&cs=tinysrgb&w=1200"
								alt="Coffee farm in Indonesia"
								fill
								sizes="(max-width: 1024px) 100vw, 50vw"
								className="object-cover"
							/>
						</div>
					</div>
				</div>
			</section>

			{/* Vision & Mission */}
			<section className="bg- py-20">
				<div className="mx-auto max-w-7xl px-6">
					<SectionTitle eyebrow="Vision & Mission" title="Why we exist" />
					<div ref={visionMissionRef} className="grid gap-8 md:grid-cols-2">
						<div className="vm-card group h-full rounded-3xl border border-cream-deep bg-background p-8 transition-all hover:shadow-xl">
							<h3 className="mb-4 font-display text-2xl text-sage">
								Our Vision
							</h3>
							<p className="leading-relaxed text-muted italic">
								To be a reliable brand in the Indonesian specialty coffee
								industry. Delivering trusted quality and consistency to global
								buyers, and known for quality, transparency, and lasting
								relationships.
							</p>
						</div>
						<div className="vm-card group h-full rounded-3xl border border-cream-deep bg-background p-8 transition-all hover:shadow-xl">
							<h3 className="mb-4 font-display text-2xl text-sage">
								Our Mission
							</h3>
							<ul className="flex flex-col gap-3">
								{[
									"Specialty grade coffee that meets global standards",
									"Sustainable sourcing and fair partnerships with farmers",
									"Full traceability from farm to shipment",
									"Long-term relationships built on trust",
									"Showcasing the finest Indonesian specialty coffee to the world",
								].map((m) => (
									<li
										key={m}
										className="flex items-start gap-3 text-sm leading-relaxed text-muted"
									>
										<span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
										{m}
									</li>
								))}
							</ul>
						</div>
					</div>
				</div>
			</section>

			{/* Commitments */}
			<section className="mx-auto max-w-7xl px-6 py-20">
				<SectionTitle eyebrow="Our Commitments" title="What you can count on" />
				<div
					ref={commitmentsRef}
					className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
				>
					{commitments.map((c) => (
						<div
							key={c.title}
							className="commitment-card group h-full rounded-2xl border border-cream-deep bg-cream p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
						>
							<h3 className="mb-2 font-display text-lg text-sage">{c.title}</h3>
							<p className="text-sm leading-relaxed text-muted">{c.desc}</p>
						</div>
					))}
				</div>
			</section>

			{/* Core values */}
			<section className="bg-cream py-20">
				<div className="mx-auto max-w-7xl px-6">
					<SectionTitle eyebrow="Core Values" title="How we operate" />
					<div
						ref={valuesRef}
						className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
					>
						{values.map((v) => (
							<div
								key={v.title}
								className="value-card group h-full rounded-2xl border border-cream-deep bg-background p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
							>
								<h3 className="mb-2 font-display text-lg text-sage">
									{v.title}
								</h3>
								<p className="text-sm leading-relaxed text-muted">{v.desc}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Legality */}
			<section className="mx-auto max-w-7xl px-6 py-20">
				<div className="rounded-3xl border border-cream-deep bg-background p-8">
					<SectionTitle
						eyebrow="Company Legality"
						title="Registered & Compliant"
						sub="Licensed Indonesian B2B exporter. Documentation available for customs clearance and buyer due diligence."
					/>
					<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
						{[
							{
								icon: Certificate,
								title: "NIB",
								desc: "Business Identification Number (NIB) 0609260020575, issued by the Indonesian Investment Ministry.",
							},
							{
								icon: ShieldCheck,
								title: "NPWP",
								desc: "Registered tax entity. Tax documentation available for trade settlement.",
							},
							{
								icon: Award,
								title: "Q-Grader Certified",
								desc: "In-house cupping program. SCA scores 84+ on approved lots.",
							},
							{
								icon: Leaf,
								title: "Organic Certified",
								desc: "Partner farms hold organic certification. Documentation provided per certified lot.",
							},
						].map((d) => (
							<div key={d.title} className="flex gap-4">
								<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sage/10 text-sage">
									<d.icon className="h-5 w-5" />
								</div>
								<div>
									<h3 className="font-display text-base text-sage">
										{d.title}
									</h3>
									<p className="text-xs leading-relaxed text-muted">{d.desc}</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* CTA */}
			<section className="mx-auto max-w-7xl px-6 pb-24">
				<div ref={ctaRef} className="relative overflow-hidden rounded-[2.5rem]">
					<div
						className="absolute inset-0"
						style={{
							backgroundImage: "url('/images/coffee-bean-bg.jpg')",
							backgroundSize: "cover",
							backgroundPosition: "center",
						}}
					/>
					<div className="absolute inset-0 bg-sage-dark/65" />
					<div className="relative z-10 p-12 text-center sm:p-16">
						<p className="mb-3 text-xs font-bold tracking-[0.25em] uppercase text-[#c3c2a6]">
							Ready to Partner?
						</p>
						<h2 className="font-display text-4xl font-bold text-cream">
							Let's build your coffee supply together
						</h2>
						<p className="mx-auto mt-4 max-w-xl text-base text-cream/80">
							We are committed to being your trusted partner in providing
							premium quality coffee beans from Indonesia. Contact us to begin a
							mutually beneficial partnership.
						</p>
						<div className="mt-4 flex flex-wrap justify-center gap-4">
							<a
								href={waHref()}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-7 py-3.5 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
							>
								Chat on WhatsApp
							</a>
						</div>
					</div>
				</div>
			</section>

			{/* Contact strip */}
			<section className="border-t border-cream-deep bg-sage py-12">
				<div className="m-auto grid max-w-7xl gap-18 px-6 text-sm sm:grid-cols-4">
					<div className="flex items-center gap-3">
						<MapPin className="h-6 w-6 shrink-0 text-white" />
						<span className="text-white">
							Jl. Bupara IV, Kp. Bumi Palasari Raya, Palasari, Cibiru, Bandung
							40615, West Java, Indonesia
						</span>
					</div>
					<div className="flex items-center gap-3">
						<img className="h-8 w-8" src="/icons/wa.svg" alt="WA" />
						<a href="tel:+6282136844579" className="text-white">
							+62 821 3684 4579
						</a>
					</div>
					<div className="flex items-center gap-3">
						<AtSign className="h-6 w-6 shrink-0 text-white" />
						<a href="mailto:info@deanacoffee.com" className="text-white">
							info@deanacoffee.com
						</a>
					</div>
					<div className="flex items-center gap-3">
						<img className="h-8 w-8" src="/icons/ig.svg" alt="IG" />
						<span className="text-white">@deanacoffee</span>
					</div>
				</div>
			</section>
		</div>
	);
}
