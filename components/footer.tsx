import Link from "next/link";
import { Globe, Mail, MapPin, MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "../lib/data";
import { waHref } from "../lib/wa";

export default function Footer() {
	const wa = waHref();

	return (
		<footer className="relative z-20 bg-sage-dark text-[#e8e6df]">
			<div className="mx-auto max-w-7xl px-6 py-16">
				<div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
					<div>
						<div className="mb-4 flex items-center gap-2.5">
							<img
								src="/images/logos/deana-logo-40x40.png"
								alt="Deana Coffee"
								className="h-10 w-10 rounded-full object-cover"
							/>
							<div>
								<p className="font-display text-lg leading-tight text-[#e8e6df]">
									Deana Kaia
								</p>
								<p className="text-xs text-white/70">Nusantara</p>
							</div>
						</div>
						<p className="max-w-xs text-sm leading-6 text-white/70">
							Indonesian specialty coffee exporter for global B2B buyers.
							Direct from farmers, traceable, ethical.
						</p>
						<div className="mt-5 flex gap-3">
							{[
								{
									href: "https://instagram.com/deanacoffee",
									label: "Instagram",
								},
								{ href: "https://twitter.com/deanacoffee", label: "Twitter" },
								{ href: "https://wa.me/6282136844579", label: "WhatsApp" },
							].map(({ href, label }) => (
								<a
									key={label}
									href={href}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={label}
									className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-sage-light hover:text-sage-light"
								>
									<span className="text-xs font-bold">{label[0]}</span>
								</a>
							))}
						</div>
					</div>

					<div>
						<h4 className="mb-4 text-sm font-bold tracking-wide text-sage-light uppercase">
							Explore
						</h4>
						<div className="flex flex-col gap-2 text-sm">
							<Link href="/" className="text-white/70 hover:text-sage-light">
								Home
							</Link>
							<Link
								href="/products"
								className="text-white/70 hover:text-sage-light"
							>
								Our Coffee
							</Link>
							<Link
								href="/blog"
								className="text-white/70 hover:text-sage-light"
							>
								Coffee News
							</Link>
							<Link
								href="/inquiry"
								className="text-white/70 hover:text-sage-light"
							>
								Inquiry
							</Link>
							<Link
								href="/login"
								className="text-white/70 hover:text-sage-light"
							>
								Buyer Portal
							</Link>
						</div>
					</div>

					<div>
						<h4 className="mb-4 text-sm font-bold tracking-wide text-sage-light uppercase">
							Origin
						</h4>
						<div className="flex flex-col gap-2 text-sm">
							<Link
								href="/products/java-preanger"
								className="text-white/70 hover:text-sage-light"
							>
								Java Preanger
							</Link>
							<Link
								href="/products/wild-luwak"
								className="text-white/70 hover:text-sage-light"
							>
								Wild Luwak
							</Link>
							<Link
								href="/products/gayo"
								className="text-white/70 hover:text-sage-light"
							>
								Aceh Gayo
							</Link>
							<Link
								href="/products/temanggung"
								className="text-white/70 hover:text-sage-light"
							>
								Robusta Temanggung
							</Link>
						</div>
					</div>

					<div>
						<h4 className="mb-4 text-sm font-bold tracking-wide text-sage-light uppercase">
							Contact Us
						</h4>
						<div className="flex flex-col gap-2.5 text-sm text-white/70">
							<a
								href={wa}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center gap-2 hover:text-sage-light"
							>
								<img className="h-5 w-5" src="/icons/wa.svg" alt="WA" /> +
								{WHATSAPP_NUMBER}
							</a>
							<a
								href="mailto:info@deanacoffee.com"
								className="flex items-center gap-2 hover:text-sage-light"
							>
								<Mail className="h-4 w-4 shrink-0" /> info@deanacoffee.com
							</a>
							<span className="flex items-center gap-2">
								<MapPin className="h-4 w-4 shrink-0" />
								Jl. Bupara IV no. B7, Palasari, Cibiru, Bandung, West Java,
								Indonesia 40614
							</span>
							<a
								href="https://www.deanacoffee.com"
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center gap-2 hover:text-sage-light"
							>
								<Globe className="h-4 w-4 shrink-0" /> @deanacoffee
							</a>
						</div>
					</div>
				</div>

				<div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row">
					<span>© 2026 PT Deana Kaia Nusantara. All rights reserved.</span>
					<span>Indonesian specialty coffee · From farm to container</span>
				</div>
			</div>
		</footer>
	);
}
