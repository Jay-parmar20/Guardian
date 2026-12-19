// import { ScrollReveal } from "@/components/animations/ScrollReveal";
// import { StaggerContainer } from "@/components/animations/StaggerContainer";
// import type {
// 	PartnerLogo,
// 	PartnersSectionContent,
// } from "@/data/audience-marketing";
// import { Container } from "@/components/common/Container";
// import { cn } from "@/utils/cn";
// import Image from "next/image";

// import "./partners-marquee.css";
// import { OutlineArrowButton } from "../common/OutlineArrowButton";
// import {
// 	audienceMarketingOutlineCtaClass,
// 	audienceMarketingOutlineCtaIconClass,
// } from "@/styles/audienceMarketingCenter";

// export function PartnersSection({
// 	content,
// 	isBuyer,
// 	headingClassName,
// }: {
// 	isBuyer: boolean;
// 	content: PartnersSectionContent;
// 	headingClassName?: string;
// }) {
// 	// Combine all logos and remove duplicates
// 	const allLogos = [...content.row1, ...content.row2];

// 	const uniqueLogos = Array.from(
// 		new Map(allLogos.map((logo) => [logo.src, logo])).values(),
// 	);

// 	// First 8 logos in row 1
// 	const firstRow = uniqueLogos.slice(0, 8);

// 	// Next 8 logos in row 2
// 	const secondRow = uniqueLogos.slice(8, 16);

// 	return (
// 		<section
// 			className={cn(
// 				"relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 bg-brand-background-subtle py-4 md:py-7 lg:py-12.5",
// 			)}
// 			aria-labelledby="partners-heading"
// 		>
// 			{/* PARTNERS MARQUEE */}
// 			<ScrollReveal direction="up" delay={0.08} distance={24}>
// 				<div className="relative mt-0 overflow-x-clip">
// 					<div className="space-y-5">
// 						{/* First 8 logos */}
// 						<LogoRow items={firstRow} direction="lr" />

// 						{/* Next 8 logos */}
// 						<LogoRow items={secondRow} direction="rl" />
// 					</div>
// 				</div>
// 			</ScrollReveal>

// 			{/* CTA */}
// 			<Container>
// 				<StaggerContainer
// 					className="
//             mt-8
//             flex
//             w-full
//             flex-col
//             items-center
//             justify-center
//             gap-4
//             px-4
//             sm:mt-16
//             sm:flex-row
//             sm:flex-wrap
//             sm:gap-6
//             sm:px-1
//           "
// 					staggerChildren={0.14}
// 				>
// 					<ScrollReveal direction="up" delay={0.08} distance={20}>
// 						<OutlineArrowButton
// 							href={content.ctaHref}
// 							iconClassName={cn(
// 								audienceMarketingOutlineCtaIconClass,
// 								"h-[10px] w-[10px] sm:h-[15px] sm:w-[15px]",
// 							)}
// 							className={cn(
// 								audienceMarketingOutlineCtaClass,
// 								"h-[44px] w-fit max-w-full px-6 py-0 text-[12px] leading-none",
// 								"sm:h-[55px] sm:px-[45px] sm:text-base",
// 							)}
// 						>
// 							READ MORE
// 						</OutlineArrowButton>
// 					</ScrollReveal>
// 				</StaggerContainer>
// 			</Container>
// 		</section>
// 	);
// }

// /**
//  * Build seamless infinite marquee.
//  * Repeats only the logos assigned to each row.
//  */
// function buildMarqueeLoop(items: readonly PartnerLogo[]) {
// 	if (items.length === 0) return [];

// 	const repeatsPerHalf = items.length <= 4 ? 4 : 2;

// 	const half: PartnerLogo[] = [];

// 	for (let r = 0; r < repeatsPerHalf; r++) {
// 		half.push(...items);
// 	}

// 	return [...half, ...half];
// }

// /**
//  * Individual marquee row.
//  */
// function LogoRow({
// 	items,
// 	direction,
// }: {
// 	items: readonly PartnerLogo[];
// 	direction: "lr" | "rl";
// }) {
// 	const loop = buildMarqueeLoop(items);

// 	if (loop.length === 0) return null;

// 	return (
// 		<div
// 			className="partners-marquee__viewport"
// 			aria-hidden="true"
// 			role="presentation"
// 		>
// 			<ul
// 				className={cn(
// 					"partners-marquee__track",
// 					direction === "lr"
// 						? "partners-marquee__track--lr"
// 						: "partners-marquee__track--rl",
// 				)}
// 			>
// 				{loop.map((item, i) => (
// 					<li key={`${item.src}-${i}`} className="shrink-0">
// 						<LogoTile item={item} decorative />
// 					</li>
// 				))}
// 			</ul>
// 		</div>
// 	);
// }

// /**
//  * Partner logo card.
//  * All logos are displayed in black using brightness-0.
//  */
// function LogoTile({
// 	item,
// 	decorative,
// }: {
// 	item: PartnerLogo;
// 	decorative?: boolean;
// }) {
// 	return (
// 		<div
// 			className={cn(
// 				"relative shrink-0 overflow-hidden rounded-sm border border-black/6 bg-white shadow-sm",
// 				"aspect-245/95 max-w-55.75",
// 				"w-[8.5rem] sm:w-[9.5rem] md:w-[10.75rem] lg:w-[13.9375rem]",
// 			)}
// 		>
// 			<div
// 				className="
//           absolute
//           inset-[12px_16px]
//           sm:inset-[14px_20px]
//           lg:inset-[16px_24px]
//         "
// 			>
// 				<Image
// 					src={item.src}
// 					alt={decorative ? "" : item.alt}
// 					fill
// 					sizes="
//             (max-width: 639px) 136px,
//             (max-width: 768px) 160px,
//             223px
//           "
// 					className="
//             object-contain
//             object-center
//             brightness-0
//           "
// 				/>
// 			</div>
// 		</div>
// 	);
// }

// old version

import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import type {
	PartnerLogo,
	PartnersSectionContent,
} from "@/data/audience-marketing";
import { Container } from "@/components/common/Container";
import { MarketingEnquireLink } from "@/components/ui/MarketingEnquireLink";
import { marketingSection } from "@/styles/marketingClasses";
import { cn } from "@/utils/cn";
import Image from "next/image";

import "./partners-marquee.css";
import { OutlineArrowButton } from "../common/OutlineArrowButton";
import {
	audienceMarketingOutlineCtaClass,
	audienceMarketingOutlineCtaIconClass,
} from "@/styles/audienceMarketingCenter";

export function PartnersSection({
	content,
	isBuyer,
	headingClassName,
}: {
	isBuyer: boolean;
	content: PartnersSectionContent;
	headingClassName?: string;
}) {
	return (
		<section
			className={cn(
				"relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 bg-brand-background-subtle py-4 md:py-7 lg:py-12.5",
			)}
			aria-labelledby="partners-heading"
		>
			<ScrollReveal direction="up" delay={0.08} distance={24}>
				<div className="relative mt-0 overflow-x-clip">
					<div className="space-y-5">
						<LogoRow items={[...content.row1]} direction="lr" />
						<LogoRow items={[...content.row2]} direction="rl" />
					</div>
				</div>
			</ScrollReveal>

			<Container>
				<StaggerContainer
					className="
		mt-8
		flex
		w-full
		flex-col
		items-center
		justify-center
		gap-4
		px-4

		sm:mt-16
		sm:flex-row
		sm:flex-wrap
		sm:gap-6
		sm:px-1
	"
					staggerChildren={0.14}
				>
					<ScrollReveal direction="up" delay={0.08} distance={20}>
						<OutlineArrowButton
							href={content.ctaHref}
							iconClassName={cn(
								audienceMarketingOutlineCtaIconClass,
								"h-[10px] w-[10px] sm:h-[15px] sm:w-[15px]",
							)}
							className={cn(
								audienceMarketingOutlineCtaClass,
								"h-[44px] w-fit max-w-full px-6 py-0 text-[12px] leading-none",
								"sm:h-[55px] sm:px-[45px] sm:text-base",
							)}
						>
							READ MORE
						</OutlineArrowButton>
					</ScrollReveal>
				</StaggerContainer>
			</Container>
		</section>
	);
}

/** Two identical halves (each half = repeated logo sets) so translate -50% loops without a visible seam. */
function buildMarqueeLoop(items: readonly PartnerLogo[]) {
	if (items.length === 0) return [];
	const repeatsPerHalf = items.length <= 4 ? 4 : 2;
	const half: PartnerLogo[] = [];
	for (let r = 0; r < repeatsPerHalf; r++) {
		half.push(...items);
	}
	return [...half, ...half];
}

function LogoRow({
	items,
	direction,
}: {
	items: readonly PartnerLogo[];
	direction: "lr" | "rl";
}) {
	const loop = buildMarqueeLoop(items);

	return (
		<div className="partners-marquee__viewport" aria-hidden role="presentation">
			<ul
				className={cn(
					"partners-marquee__track",
					direction === "lr"
						? "partners-marquee__track--lr"
						: "partners-marquee__track--rl",
				)}
			>
				{loop.map((item, i) => (
					<li key={`${item.src}-${i}`} className="shrink-0">
						<LogoTile item={item} decorative />
					</li>
				))}
			</ul>
		</div>
	);
}

/** Figma: outer card 223×95 (w×h); inner padding 20px horizontal, 10px vertical. */

function LogoTile({
	item,
	decorative,
}: {
	item: PartnerLogo;
	decorative?: boolean;
}) {
	return (
		<div
			className={cn(
				"relative shrink-0 overflow-hidden rounded-sm border border-black/6 bg-white shadow-sm",
				"aspect-245/95 max-w-55.75",
				"w-[8.5rem] sm:w-[9.5rem] md:w-[10.75rem] lg:w-[13.9375rem]",
			)}
		>
			{/* Consistent inner spacing for every logo */}
			<div
				className="
					absolute
					inset-[12px_16px]
					sm:inset-[14px_20px]
					lg:inset-[16px_24px]
				"
			>
				<Image
					src={item.src}
					alt={decorative ? "" : item.alt}
					fill
					sizes="
						(max-width: 639px) 136px,
						(max-width: 768px) 160px,
						223px
					"
					//className="object-contain object-center [filter:grayscale(1)_brightness(.85)_contrast(1.5)]"
					className="object-contain object-center [filter:grayscale(1)_brightness(.7)_contrast(3)]"
				/>
			</div>
		</div>
	);
}
