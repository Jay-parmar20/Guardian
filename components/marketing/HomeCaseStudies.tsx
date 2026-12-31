"use client";

import { OutlineArrowButton } from "@/components/common/OutlineArrowButton";
import { CarouselControls } from "@/components/ui/CarouselControls";
import type { CaseStudiesContent, CaseStudy } from "@/data/home-case-studies";
import { getCaseStudies } from "@/src/api/services/caseStudyService";
import { isAxiosError } from "axios";
import {
	AnimatePresence,
	motion,
	useReducedMotion,
	type Transition,
} from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./HomeCaseStudies.module.css";
import { ScrollReveal } from "../animations/ScrollReveal";

type Direction = -1 | 1;
type SlideTarget = { index: number; direction: Direction };

const slideTransition: Transition = {
	duration: 0.72,
	ease: [0.4, 0, 0.25, 1],
};

const slideVariants = {
	enter: (direction: Direction) => ({ x: direction === 1 ? "100%" : "-100%" }),
	center: { x: "0%" },
	exit: (direction: Direction) => ({ x: direction === 1 ? "-100%" : "100%" }),
};

function photo(image: string) {
	return { backgroundImage: `url("${image}")` };
}

export function HomeCaseStudies({ content }: { content: CaseStudiesContent }) {
	const { sectionTitle, readMoreHref, readMoreLabel } = content;
	const [slides, setSlides] = useState<CaseStudy[]>([]);
	useEffect(() => {
		const controller = new AbortController();
		getCaseStudies(false, controller.signal)
			.then((rows) => {
				if (!controller.signal.aborted) setSlides(rows);
			})
			.catch((error) => {
				if (controller.signal.aborted) return;
				// Only use legacy slides while the API route hasn't been deployed.
				// An intentionally empty list must not bring hidden studies back.
				if (isAxiosError(error) && error.response?.status === 404) {
					setSlides(content.slides);
				} else {
					console.warn("Unable to load case studies.", error);
				}
			});
		return () => controller.abort();
	}, [content.slides]);

	const count = slides.length;
	const [{ index, direction }, setSlide] = useState<SlideTarget>({
		index: 0,
		direction: 1,
	});
	const requested = useRef<SlideTarget | null>(null);
	const reduceMotion = useReducedMotion();
	const current = slides[index];
	if (!current) return null;

	// Combine quick clicks into one destination while the current pair finishes sliding.
	function navigate(target: SlideTarget) {
		if (requested.current) {
			requested.current = target;
			return;
		}
		if (target.index === index) return;
		if (!reduceMotion) requested.current = target;
		setSlide(target);
	}

	function finishSlide() {
		const target = requested.current;
		requested.current = null;
		if (target) navigate(target);
	}

	function move(step: Direction) {
		const from = requested.current?.index ?? index;
		navigate({ index: (from + step + count) % count, direction: step });
	}

	function selectSlide(target: number) {
		navigate({ index: target, direction: target > index ? 1 : -1 });
	}

	return (
		<section
			aria-labelledby="case-studies-heading"
			aria-roledescription="carousel"
			className={styles.section}
		>
			<ScrollReveal direction="up" distance={32} className="w-full">
				<h2
					id="case-studies-heading"
					className="mb-8 mt-14 md:mt-0 mx-auto text-center uppercase text-brand-text-primary qs-reg font-normal text-[32px] sm:text-[40px] md:text-[50px]  leading-[1.1] tracking-[0.05em]"
				>
					{sectionTitle}
				</h2>
			</ScrollReveal>

			<div className={styles.track}>
				{count > 1 && (
					<AnimatePresence initial={false}>
						<motion.div
							key={`preview-${index}`}
							className={styles.previews}
							aria-hidden="true"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							transition={reduceMotion ? { duration: 0 } : slideTransition}
						>
							<div
								className={styles.previous}
								style={photo(slides[(index + count - 1) % count].image)}
							/>
							<div
								className={styles.next}
								style={photo(slides[(index + 1) % count].image)}
							/>
						</motion.div>
					</AnimatePresence>
				)}

				<div className={styles.viewport} aria-live="polite" aria-atomic="true">
					<AnimatePresence
						initial={false}
						custom={direction}
						onExitComplete={finishSlide}
					>
						<motion.article
							key={`slide-${index}`}
							className={styles.card}
							custom={direction}
							variants={slideVariants}
							initial={reduceMotion ? false : "enter"}
							animate="center"
							exit={reduceMotion ? undefined : "exit"}
							transition={slideTransition}
						>
							{/* Single full-width background image */}
							<div
								className={styles.photo}
								style={photo(current.image)}
								aria-hidden="true"
							/>

							{/* Full-width gradient overlay */}
							<div className={styles.gradient} aria-hidden="true" />

							{/* Left section */}
							<div className={styles.visual}>
								<div className={styles.brand}>
									{current.logo ? (
										<Image
											src={current.logo}
											unoptimized
											alt={current.brand}
											fill
											sizes="190px"
											className="object-contain object-left-top brightness-0"
										/>
									) : (
										<span className="n-bold">{current.brand}</span>
									)}
								</div>

								<div className={styles.results}>
									<h3 className="n-bold">{current.name}</h3>

									<ul className="n-bold">
										{current.results.map((result) => (
											<li key={result}>{result}</li>
										))}
									</ul>
								</div>
							</div>

							{/* Right section with blurred background */}
							<div className={styles.copy}>
								<div>
									<h4 className="n-bold">Objective</h4>
									<p>{current.objective}</p>
								</div>

								<div>
									<h4 className="n-bold">Solution</h4>
									<ul>
										{current.solutions.map((line) => (
											<li key={line}>{line}</li>
										))}
									</ul>
								</div>
							</div>
						</motion.article>
					</AnimatePresence>
				</div>

				{count > 1 && (
					<CarouselControls
						currentIndex={index}
						total={count}
						onPrev={() => move(-1)}
						onNext={() => move(1)}
						prevLabel="Previous case study"
						nextLabel="Next case study"
						showCounter={false}
						className={styles.controls}
					/>
				)}
			</div>

			{count > 1 && (
				<div
					className={styles.dots}
					role="group"
					aria-label="Choose a case study"
				>
					{slides.map((slide, i) => (
						<button
							type="button"
							key={`dot-${i}`}
							aria-label={`Show ${slide.name}`}
							aria-current={index === i ? "true" : undefined}
							onClick={() => selectSlide(i)}
						/>
					))}
				</div>
			)}

			<OutlineArrowButton
				href={readMoreHref}
				className="min-h-11 sm:min-w-[283px]"
			>
				{readMoreLabel}
			</OutlineArrowButton>
		</section>
	);
}
