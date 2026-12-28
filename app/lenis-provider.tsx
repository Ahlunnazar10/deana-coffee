// app/lenis-provider.tsx
"use client";

import { ReactLenis, type LenisRef } from "lenis/react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function LenisProvider({ children }: { children: React.ReactNode }) {
	const lenisRef = useRef<LenisRef>(null);

	useEffect(() => {
		function raf(time: number) {
			// Required: GSAP ticker gives seconds; Lenis needs ms
			lenisRef.current?.lenis?.raf(time * 50);
			ScrollTrigger.update();
		}
		gsap.ticker.add(raf);
		gsap.ticker.lagSmoothing(0);
		return () => gsap.ticker.remove(raf);
	}, []);

	return (
		<ReactLenis
			root
			options={{
				autoRaf: false,
				lerp: 0.1, // tuned after the timing fix
			}}
			ref={lenisRef}
		>
			{children}
		</ReactLenis>
	);
}
