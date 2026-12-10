"use client";

import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Container } from "@/components/common/Container";
import { cn } from "@/utils/cn";
import Image from "next/image";
import { motion } from "framer-motion";

type ReasonCard = {
	id: string;
	title: string;
	subtitle?: string;
	imageSrc: string;
	imageAlt: string;
	/** Relative width weight within the row — mirrors Figma card widths */
	flex: number;
	/** Whether to show the arrow link indicator */
	showArrow?: boolean;
};

const REASONS: ReasonCard[] = [
	{
		id: "culture",
		title: "Client-First Advisory Culture",
		imageSrc: "/images/partners/career/1.svg",
		imageAlt: "Advisory culture at The Guardians",
		subtitle: "",
		flex: 260,
	},
	{
		id: "transactions",
		title: "Exposure to High-Value Transactions",
		subtitle: "",
		imageSrc: "/images/partners/career/2.svg",
		imageAlt: "High-value transactions exposure",
		flex: 260,
	},
	{
		id: "growth",
		title: "Professional Growth Over Hierarchy",
		subtitle: "",
		imageSrc: "/images/partners/career/3.svg",
		imageAlt: "Professional growth environment",
		flex: 260,
		showArrow: true,
	},
	{
		id: "process",
		title: "Refined, Process-Driven Environment",
		subtitle: "",
		imageSrc: "/images/partners/career/4.svg",
		imageAlt: "Refined process-driven environment",
		flex: 260,
	},
];

function ReasonCardArrow() {
	return (
		<svg width="51" height="12" viewBox="0 0 51 12" fill="none" aria-hidden>
			<path
				d="M0 6H49M49 6L44 1M49 6L44 11"
				stroke="#000000"
				strokeWidth="1.8"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

export function ReasonCard({
	card,
	variant = "desktop",
}: {
	card: ReasonCard;
	variant?: "desktop" | "mobile";
}) {
	const isMobile = variant === "mobile";

	return (
		<motion.div
			className={cn(
				isMobile
					? "relative h-[150px] w-full overflow-hidden bg-white"
					: "group relative min-h-[200px] min-w-0 shrink basis-0 overflow-hidden bg-white sm:min-h-0",
			)}
			style={
				isMobile
					? undefined
					: {
							flexGrow: card.flex,
							flexBasis: 0,
							willChange: "flex-grow",
						}
			}
			whileHover={
				isMobile
					? undefined
					: {
							flexGrow: 900,
						}
			}
			transition={
				isMobile
					? undefined
					: {
							flexGrow: {
								duration: 0.7,
								ease: [0.22, 1, 0.36, 1],
							},
						}
			}
		>
			{/* Image */}
			<div className="absolute inset-0 z-0 overflow-hidden">
				<Image
					src={card.imageSrc}
					alt={card.imageAlt}
					fill
					className={cn(
						"select-none object-cover object-center",
						!isMobile && [
							"transform-gpu",
							"transition-transform",
							"duration-700",
							"ease-[cubic-bezier(0.22,1,0.36,1)]",
							"will-change-transform",
							"group-hover:scale-[1.06]",
						],
					)}
					sizes={
						isMobile
							? "100vw"
							: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
					}
				/>

				{/* Existing gradient */}
				<div
					className={cn(
						"absolute inset-0 bg-linear-to-t to-transparent",
						!isMobile && [
							"transition-opacity",
							"duration-700",
							"ease-[cubic-bezier(0.22,1,0.36,1)]",
						],
					)}
				/>
			</div>

			{/* Content */}
			<div
				className={cn(
					"absolute z-10",
					isMobile
						? "inset-0 flex flex-col items-center justify-center px-5 text-center"
						: "inset-x-0 bottom-0 p-5",
				)}
			>
				<h3
					className={cn(
						"n-bold text-brand-text-primary",
						isMobile
							? "w-full text-center text-[20px] leading-[28px]"
							: [
									"text-xl leading-snug",
									"transform-gpu",
									"transition-transform",
									"duration-500",
									"ease-[cubic-bezier(0.22,1,0.36,1)]",
									"group-hover:-translate-y-0.5",
								],
					)}
				>
					{card.title}
				</h3>

				{card.subtitle ? (
					<p
						className={cn(
							"n-book text-sm leading-normal text-brand-text-primary",
							isMobile
								? "mt-2 opacity-100"
								: [
										"mt-1",
										"max-h-0",
										"-translate-y-1",
										"overflow-hidden",
										"opacity-0",

										"transition-[max-height,opacity,transform]",
										"duration-500",
										"ease-[cubic-bezier(0.22,1,0.36,1)]",

										"group-hover:max-h-20",
										"group-hover:translate-y-0",
										"group-hover:opacity-100",
									],
						)}
					>
						{card.subtitle}
					</p>
				) : null}
			</div>
		</motion.div>
	);
}

function ReasonsToJoinMobileStack() {
	return (
		<div className="mt-8 flex flex-col gap-5 sm:hidden">
			{REASONS.map((card, index) => (
				<motion.div
					key={card.id}
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.2 }}
					transition={{
						duration: 0.5,
						delay: index * 0.08,
						ease: [0.22, 1, 0.36, 1],
					}}
				>
					<ReasonCard card={card} variant="mobile" />
				</motion.div>
			))}
		</div>
	);
}

export function ReasonsToJoin() {
	return (
		<section
			className="bg-white pt-6 pb-6 sm:pt-0 sm:pb-0 "
			aria-labelledby="reasons-heading"
		>
			<Container>
				<ScrollReveal direction="up" distance={30}>
					<h2 className="qs-reg mx-auto max-w-[330px] text-center text-[30px] uppercase leading-[36px] tracking-[0.05em] text-[#000000] sm:max-w-none sm:text-[clamp(1.75rem,3.5vw,3.125rem)] sm:leading-tight">
						Reasons to Join Guardians
					</h2>
				</ScrollReveal>

				<ReasonsToJoinMobileStack />

				<ScrollReveal
					className={cn(
						"mt-4 hidden h-[clamp(260px,35vw,450px)] sm:mt-8 sm:flex sm:flex-row sm:gap-4 md:mt-8 lg:mt-10",
					)}
					direction="up"
					delay={0.08}
					distance={24}
				>
					{REASONS.map((card) => (
						<ReasonCard key={card.id} card={card} variant="desktop" />
					))}
				</ScrollReveal>
			</Container>
		</section>
	);
}
