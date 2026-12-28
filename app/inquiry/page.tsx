import type { Metadata } from "next";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import Image from "next/image";
import { WHATSAPP_NUMBER, COMPANY_INFO } from "../../lib/data";

const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
	"Hello Deana Coffee, I would like to make an inquiry.",
)}`;

export const metadata: Metadata = {
	title: "Contact Us",
	description:
		"Get in touch with Deana Coffee — office address, WhatsApp, and social media.",
};

export default function ContactPage() {
	return (
		<div className="relative min-h-screen pt-18">
			{/* Parallax Background */}
			<div
				className="fixed inset-0 -z-10 opacity-40"
				style={{
					backgroundImage: "url(/images/coffee-bean-contact-us-bg.png)",
					backgroundSize: "contain",
					backgroundPosition: "center",
					backgroundAttachment: "fixed",
				}}
			/>
			<div
				className="fixed inset-0 -z-10 bg-white/80"
				style={{ backdropFilter: "blur(2px)" }}
			/>

			<div className="relative mx-auto max-w-6xl px-6 py-14">
				<h1 className="mb-3 text-center font-display text-4xl text-brown-dark lg:text-5xl">
					Contact Us
				</h1>
				<p className="mb-12 text-center text-brown-dark/70">
					At the service of international buyers for premium Indonesian coffee exports
				</p>

				<div className="grid gap-10 lg:grid-cols-2">
					{/* Left: Map + Address */}
					<div>
						<div className="mb-6 overflow-hidden rounded-3xl border border-cream-deep">
							<iframe
								src={COMPANY_INFO.mapsEmbed}
								width="100%"
								height="400"
								style={{ border: 0 }}
								allowFullScreen
								loading="lazy"
								referrerPolicy="no-referrer-when-downgrade"
							/>
						</div>
						<div className="rounded-3xl border border-cream-deep bg-cream p-6">
							<div className="mb-4 flex items-start gap-3">
								<MapPin className="mt-1 h-5 w-5 shrink-0 text-sage" />
								<div>
									<h3 className="mb-1 font-display text-lg text-brown-dark">
										Office Address
									</h3>
									<p className="text-sm text-brown-dark/70">
										{COMPANY_INFO.address}
									</p>
								</div>
							</div>
							<div className="mb-4 flex items-start gap-3">
								<Phone className="mt-1 h-5 w-5 shrink-0 text-sage" />
								<div>
									<h3 className="mb-1 font-display text-lg text-brown-dark">
										Phone
									</h3>
									<a
										href={`tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, "")}`}
										className="text-sm text-brown-dark/70 hover:text-sage"
									>
										{COMPANY_INFO.phone}
									</a>
								</div>
							</div>
							<div className="flex items-start gap-3">
								<Mail className="mt-1 h-5 w-5 shrink-0 text-sage" />
								<div>
									<h3 className="mb-1 font-display text-lg text-brown-dark">
										Email
									</h3>
									<a
										href={`mailto:${COMPANY_INFO.email}`}
										className="text-sm text-brown-dark/70 hover:text-sage"
									>
										{COMPANY_INFO.email}
									</a>
								</div>
							</div>
						</div>
					</div>

					{/* Right: WhatsApp CTA + Socials */}
					<div className="flex flex-col gap-6">
						<div className="rounded-3xl bg-linear-to-br from-whatsapp to-green-600 p-8 text-center text-white shadow-xl">
							<img className="mx-auto h-20 w-20" src="/icons/wa.svg" alt="WA" />
							<h2 className="mb-2 font-display text-2xl">
								Chat With Us on WhatsApp
							</h2>
							<p className="mb-6 text-sm opacity-90">
								Fast responses for inquiries, quotations, and sample requests
							</p>
							<a
								href={waHref}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-block rounded-full bg-white px-8 py-4 font-display text-lg font-bold text-whatsapp shadow-lg transition-transform hover:scale-105"
							>
								Start Chatting Now
							</a>
						</div>

						<div className="rounded-3xl border border-cream-deep bg-cream p-8">
							<h3 className="mb-6 text-center font-display text-xl text-brown-dark">
								Follow Us
							</h3>
							<div className="flex flex-wrap justify-center gap-4">
								{[
									{
										name: "Instagram",
										url: COMPANY_INFO.socials.instagram,
										icon: "/icons/instagram.svg",
									},
									{
										name: "TikTok",
										url: COMPANY_INFO.socials.tiktok,
										icon: "/icons/tiktok.svg",
									},
									{
										name: "Facebook",
										url: COMPANY_INFO.socials.facebook,
										icon: "/icons/facebook.svg",
									},
									{
										name: "LinkedIn",
										url: COMPANY_INFO.socials.linkedin,
										icon: "/icons/linkedin.svg",
									},
									{
										name: "YouTube",
										url: COMPANY_INFO.socials.youtube,
										icon: "/icons/youtube.svg",
									},
								].map((social) => (
									<a
										key={social.name}
										href={social.url}
										target="_blank"
										rel="noopener noreferrer"
										className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-brown-dark/10 bg-white transition-all hover:scale-110 hover:border-sage hover:shadow-lg"
										title={social.name}
									>
										<Image
											src={social.icon}
											alt={social.name}
											width={28}
											height={28}
										/>
									</a>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
