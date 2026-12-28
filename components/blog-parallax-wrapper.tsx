"use client";

import Image from "next/image";
import { useParallax } from "../hooks/use-parallax";

export function BlogParallaxWrapper({
	children,
}: {
	children: React.ReactNode;
}) {
	const bgRef = useParallax(0.3);

	return (
		<div className="relative min-h-screen">
			<div ref={bgRef} className="fixed inset-0 -z-10 opacity-[0.06]">
				<Image
					src="/images/coffee-bean-article-bg.png"
					alt=""
					fill
					className="object-cover"
					priority
				/>
			</div>
			{children}
		</div>
	);
}
