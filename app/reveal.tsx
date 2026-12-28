"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

export function Reveal() {
	const ref = useRef<HTMLDivElement>(null);

	useGSAP(
		() => {
			gsap.to(".panel", {
				yPercent: -100,
				ease: "none",
				scrollTrigger: {
					trigger: ref.current,
					start: "top top",
					end: "+=150%",
					scrub: true,
					pin: true,
				},
			});
		},
		{ scope: ref },
	);

	return <div ref={ref}>{/* .panel children */}</div>;
}
