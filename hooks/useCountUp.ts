"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

type Options = {
	duration?: number;
	delay?: number;
};

export function useCountUp(
	end: number,
	active: boolean,
	{ duration = 1100, delay = 0 }: Options = {},
) {
	const prefersReducedMotion = useReducedMotion();
	const [value, setValue] = useState(0);

	useEffect(() => {
		if (!active || prefersReducedMotion) return;

		let raf = 0;
		let startTime: number | null = null;
		let lastValue = -1;

		const tick = (now: number) => {
			if (startTime === null) {
				startTime = now + delay;
			}

			if (now < startTime) {
				raf = requestAnimationFrame(tick);
				return;
			}

			const progress = Math.min((now - startTime) / Math.max(duration, 1), 1);

			const eased = 1 - Math.pow(1 - progress, 3);
			const nextValue = Math.round(end * eased);

			if (nextValue !== lastValue) {
				lastValue = nextValue;
				setValue(nextValue);
			}

			if (progress < 1) {
				raf = requestAnimationFrame(tick);
			}
		};

		raf = requestAnimationFrame(tick);

		return () => cancelAnimationFrame(raf);
	}, [active, end, duration, delay, prefersReducedMotion]);

	if (!active) return 0;
	if (prefersReducedMotion) return end;

	return value;
}
