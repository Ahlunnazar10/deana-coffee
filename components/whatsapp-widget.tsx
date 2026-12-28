"use client";

import { MessageCircle } from "lucide-react";
import { waHref } from "../lib/wa";
import { cn } from "./ui";

export default function WhatsAppWidget({
	productName,
	className,
}: {
	productName?: string;
	className?: string;
}) {
	return (
		<a
			href={waHref(productName)}
			target="_blank"
			rel="noopener noreferrer"
			aria-label="Chat via WhatsApp"
			className={cn(
				"group fixed bottom-6 right-6 z-40 flex h-16 w-16 items-center justify-center rounded-full bg-whatsapp text-white shadow-lift transition-all duration-200 hover:scale-110",
				className,
			)}
		>
			<img className="h-12 w-12" src="/icons/wa.svg" alt="WA" />
			<span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-foreground px-3 py-1.5 text-xs font-medium text-background opacity-0 transition-opacity group-hover:opacity-100">
				Chat with us on WhatsApp
			</span>
		</a>
	);
}
