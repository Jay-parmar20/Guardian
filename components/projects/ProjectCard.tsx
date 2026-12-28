"use client";

import { ArrowIconLink } from "@/components/ui/ArrowIconLink";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";

export type BadgeVariant = "units-left" | "completed";

export interface ProjectCardProps {
	imageSrc: string | null;
	imageAlt?: string;
	title: string;
	subtitle: string;
	href?: string;
	badge?: {
		label?: string;
		count?: number;
		variant: BadgeVariant;
	};
	stage: string;
	completionDate?: string;
	area?: string;
	configuration?: string;
	startingPrice?: number;
}

function ProjectCardImageMissing({ label }: { label: string }) {
	return (
		<div
			className="absolute inset-0 flex items-center justify-center bg-[#ececec] px-5"
			role="img"
			aria-label={label}
		>
			<div className="flex max-w-full items-center gap-2.5 text-[#5f6368]">
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.5"
					className="h-[18px] w-[18px] shrink-0 opacity-80"
					aria-hidden
				>
					<rect x="3.5" y="5.5" width="17" height="13" rx="1.25" />
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M8 14l2.5-2.5L13 14l2-2 3 3"
					/>
					<path strokeLinecap="round" d="M4.5 4.5l15 15" />
				</svg>
				<span className="n-reg truncate text-[13px] leading-snug">{label}</span>
			</div>
		</div>
	);
}

export function ProjectCard({
	imageSrc,
	imageAlt = "",
	title,
	subtitle,
	href = "#",
	badge,
	stage,
	completionDate,
	area,
	configuration,
	startingPrice,
}: ProjectCardProps) {
	const [imageFailed, setImageFailed] = useState(false);
	const projectYear = completionDate?.match(/^(\d{4})(?:-|$)/)?.[1];

	const formattedArea =
		area && Number(area) > 0 ? Number(area).toLocaleString("en-IN") : null;

	const formattedPrice =
		startingPrice && startingPrice > 0
			? startingPrice.toLocaleString("en-IN")
			: null;

	useEffect(() => {
		setImageFailed(false);
	}, [imageSrc]);

	const badgeClass =
		badge?.variant === "completed" ? "bg-[#161616]" : "bg-[#8F8183]";
	const isCompletedProject = badge?.variant === "completed";
	const hasBadgeCount =
		typeof badge?.count === "number" && Number.isFinite(badge.count);
	const shouldShowCompletedBadge =
		Boolean(badge) &&
		isCompletedProject &&
		(stage === "Completed" || stage === "All");
	const shouldShowUnitsBadge =
		Boolean(badge) &&
		!isCompletedProject &&
		hasBadgeCount &&
		(stage === "Ongoing" || stage === "All");
	const shouldShowBadge = shouldShowCompletedBadge || shouldShowUnitsBadge;
	const badgeText = shouldShowCompletedBadge
		? "Completed"
		: `${badge?.count} ${badge?.count === 1 ? "unit" : "units"} left`;

	const missingLabel = imageAlt.trim() || title.trim() || "Image not added";
	const resolvedImageSrc = imageSrc?.trim() ?? "";
	const showMissingImage = !resolvedImageSrc || imageFailed;

	return (
		<article
			className={cn(
				"group/project relative flex h-full flex-col overflow-hidden bg-white",
				"shadow-[0_4px_24px_rgba(0,0,0,0.08)]",
				"transition-shadow duration-500 ease-out",
				"hover:shadow-[0_8px_32px_rgba(0,0,0,0.20)]",
			)}
		>
			<Link
				href={href}
				className="relative block aspect-[4/3] w-full overflow-hidden bg-[#BCBDC0] sm:aspect-[16/10]"
				aria-label={`View ${title}`}
			>
				{showMissingImage ? (
					<ProjectCardImageMissing label={missingLabel} />
				) : (
					<img
						src={resolvedImageSrc}
						alt={imageAlt}
						loading="lazy"
						decoding="async"
						onError={() => setImageFailed(true)}
						className="
  absolute inset-0
  h-full w-full
  object-cover
  motion-safe:transition-transform
  motion-safe:duration-700
  motion-safe:ease-out
  motion-safe:group-hover/project:scale-[1.05]
  motion-safe:group-focus-within/project:scale-[1.05]
"
					/>
				)}
				{/* PROJECT IMAGE PROGRESSIVE BLUR */}
				<div
					aria-hidden="true"
					className="
    pointer-events-none
    absolute inset-0
    backdrop-blur-[8px]
    backdrop-brightness-[0.85]
    opacity-0
    transition-opacity
    duration-500
    ease-in-out
    group-hover/project:opacity-100
    group-focus-within/project:opacity-100
    [@media(hover:none)]:opacity-100
  "
					style={{
						maskImage:
							"linear-gradient(to bottom, transparent 25%, rgba(0,0,0,0.3) 50%, black 90%)",
						WebkitMaskImage:
							"linear-gradient(to bottom, transparent 25%, rgba(0,0,0,0.3) 50%, black 90%)",
					}}
				/>
				{/* PROJECT HOVER DETAILS */}
				{(formattedArea ||
					(configuration && configuration !== "—") ||
					formattedPrice) && (
					<div
						className="
      pointer-events-none
      absolute inset-0
      flex flex-col justify-end

p-4 sm:p-5 lg:p-5 lg:pb-8
      opacity-0
      transition-opacity
      duration-500
      ease-out
      group-hover/project:opacity-100
      group-focus-within/project:opacity-100
      [@media(hover:none)]:opacity-100
    "
					>
						<div
							className="
        flex flex-col
        items-start
        gap-2 sm:gap-3
        text-left text-white
       n-bold
        text-[13px]
        sm:text-[15px]
        lg:text-[18px]
      "
						>
							{formattedArea && (
								<p className="border-l-2 border-white pl-3">
									Area – {formattedArea} sq. ft.
								</p>
							)}

							{configuration && configuration !== "—" && (
								<p className="border-l-2 border-white pl-3">
									Configuration – {configuration}
								</p>
							)}

							{formattedPrice && (
								<p className="border-l-2 border-white pl-3">
									Starting Price – ₹{formattedPrice}
								</p>
							)}
						</div>
					</div>
				)}

				{/* PROJECT YEAR TAG */}
				{projectYear && (
					<div
						className="
      absolute right-0 top-3
      z-10
      flex items-center justify-center
      bg-[#161616]
      px-5 py-2
      text-white
      sm:top-5
      sm:px-6
      sm:py-2
    "
					>
						<span
							className="
        n-bold
        text-[12px]
        tracking-[0.14em]
        sm:text-[14px]
      "
						>
							{projectYear}
						</span>
					</div>
				)}
				{shouldShowBadge ? (
					<div
						className={cn(
							"absolute top-3 z-10 rounded-none px-4 py-1.5 sm:top-4 sm:px-4 sm:py-1.5",
							shouldShowCompletedBadge
								? "left-3 sm:left-0"
								: "left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0",
							badgeClass,
						)}
					>
						<span className="n-bold text-[11px] uppercase leading-none tracking-[0.14em] text-white sm:text-[12px]">
							{badgeText}
						</span>
					</div>
				) : null}
			</Link>

			<div
				className={cn(
					"flex flex-1 flex-col items-center gap-3 bg-[#ecebeb] px-4 py-4 text-center",
					"sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-5 sm:text-left",
				)}
			>
				<Link
					href={href}
					className="flex min-h-0 min-w-0 flex-1 flex-col justify-center sm:w-auto"
				>
					<p className="line-clamp-2 n-bold fs-24 leading-snug text-[#161616] text-center sm:text-left sm:text-lg">
						{title}
					</p>
					<p className="mt-1 line-clamp-2 n-reg fs-20 text-sm leading-snug text-[#161616]/60 text-center sm:text-left sm:text-[15px]">
						{subtitle}
					</p>
				</Link>

				<ArrowIconLink
					href={href}
					aria-label={`View ${title}`}
					className={cn(
						"inline-flex shrink-0 rounded-none",
						"!h-[55px] !w-[75px]",
					)}
				/>
			</div>
		</article>
	);
}
