"use client";
import { Container } from "@/components/common/Container";
import {
	ContactEnquiryEmailIcon,
	ContactEnquiryPhoneIcon,
} from "@/components/common/ContactEnquiryIcons";
import { IconArrowUpRight, IconChevronDown } from "@/components/common/icons";
import {
	FooterPopoverDropdown,
	type FooterPopoverItem,
} from "@/components/sections/FooterPopoverDropdown";
import { CONTACT_ENQUIRIES } from "@/data/contactEnquiries";
import { cn } from "@/utils/cn";
import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";

const locations = [
	{
		label: "Mumbai",
		address:
			"C-602 & 603, ONE BKC, G Block, Bandra Kurla Complex, Bandra (E), Mumbai - 400051",
	},
	{
		label: "Pune",
		address:
			"Westport, Unit No 410, Survey Nos. 32/1A/1/30 to 38 & 54 of Revenue Village, Pan Card Club Road, Baner, Pune 411045",
	},
	{
		label: "Dubai",
		address:
			"TGREA International Advisory LLC, Office No 1807, Lake Central Tower, Business Bay, Dubai (UAE)",
	},
	{
		label: "Goa",
		address:
			"The Guardians Real Estate Advisory, 708, 7th floor, Gera's Imperium Grand, Patto Centre, Panjim, Goa 403001",
	},
	{
		label: "Delhi",
		address:
			"Emaar Digital Greens Tower B, Unit No. 812/814, Sector 61, Gurugram - 122001",
	},
] as const;
const accordionPanelCls =
	"overflow-hidden transition-all duration-300 ease-in-out";

const accordionPanelOpenCls = "max-h-40 opacity-100";
const accordionPanelClosedCls = "max-h-0 opacity-0";

const queriesAccordionOpenCls = "max-h-44 opacity-100";

const footerEnquiryLinkCls =
	"inline-flex items-center gap-2 fs-10 md:fs-12 n-book text-white transition-colors hover:text-white/80";

/** Figma: left sub-col Facebook/Instagram, right sub-col Twitter/X & LinkedIn */
const socialLeftCol = [
	{
		label: "Facebook",
		href: "https://www.facebook.com/TheGuardiansRealEstateAdvisory",
		iconSrc: "/images/facebook.svg",
	},
	{
		label: "Instagram",
		href: "https://www.instagram.com/theguardiansrealestateadvisory/",
		iconSrc: "/images/instagram.svg",
	},
] as const;
const socialRightCol = [
	{
		label: "Youtube",
		href: "https://www.youtube.com/channel/UCo7pMykCz4xj6xSmamJsxCw",
		iconSrc: "/images/youtube.svg",
	},
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/company/theguardiansrealestateadvisory/home/",
		iconSrc: "/images/linkedIn.svg",
	},
] as const;

const footerMediaItems: FooterPopoverItem[] = [
	{ label: "Newsroom", href: "/newsroom" },
	{ label: "Blog", href: "/blog" },
	{ label: "Magazine", href: "/magazine" },
];

/**
 * Figma section labels — small ALL-CAPS Nexa, tracked, white.
 * Not bold: these are UI labels, not headings.
 */
const sectionTitleCls =
	"block w-full n-bold text-[14px] leading-[1.35] uppercase tracking-[0.09em] text-white text-center sm:text-left sm:fs-18 sm:lh-25 sm:tracking-[0.10em]";

/** Full-width list under Location / Have queries — borders must span column width. */
const dropdownListCls =
	"mt-2 w-full min-w-0 list-none p-0 [&>li]:w-full [&>li]:min-w-0 n-book text-[12px] leading-[1.35] sm:fs-14 sm:lh-20";

/**
 * Figma dropdown row — border-bottom separator + chevron.
 * Figma shows white divider lines between each city / query.
 */
const dropdownRowCls =
	"box-border flex min-h-[40px] w-full min-w-0 max-w-full items-center justify-between gap-2 border-b border-white py-1.5 text-left text-white transition-colors hover:text-white/80 sm:min-h-0 sm:py-[7px]";

/** Social + Quick links — shared bottom band on mobile two-column footer */
const footerBottomSectionCls = "mt-auto w-full min-w-0 pt-6 sm:pt-8";

function FooterAccordionItem({
	label,
	isOpen,
	onToggle,
	panelClassName,
	children,
}: {
	label: string;
	isOpen: boolean;
	onToggle: () => void;
	panelClassName?: string;
	children: ReactNode;
}) {
	return (
		<li>
			<button
				suppressHydrationWarning
				type="button"
				className={dropdownRowCls}
				aria-expanded={isOpen}
				onClick={onToggle}
			>
				<span>{label}</span>
				<IconChevronDown
					className={cn(
						"h-4 w-4 shrink-0 text-white transition-transform duration-300",
						isOpen && "rotate-180",
					)}
				/>
			</button>
			<div
				className={cn(
					accordionPanelCls,
					isOpen
						? (panelClassName ?? accordionPanelOpenCls)
						: accordionPanelClosedCls,
				)}
			>
				{children}
			</div>
		</li>
	);
}

function QuickLinkRow({
	items,
}: {
	items: { label: string; href: string; showDot?: boolean }[];
}) {
	return (
		<ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
			{items.map((item) => (
				<li key={item.href}>
					<Link
						href={item.href}
						className="inline-flex items-center gap-x-1.5 n-book text-[13px] leading-[1.7] text-white transition-colors hover:text-white/80"
					>
						{item.showDot !== false && (
							<span
								className="inline-block shrink-0 w-[3px] h-[3px] rounded-full bg-white"
								aria-hidden
							/>
						)}
						{item.label}
					</Link>
				</li>
			))}
		</ul>
	);
}

function MobileFooter() {
	const [openLocation, setOpenLocation] = useState<string | null>(null);
	const [openQuery, setOpenQuery] = useState<string | null>(null);

	const mobileSectionTitleCls =
		"n-bold text-center text-[16px] leading-[1.4] uppercase tracking-[0.12em] text-white";

	const mobileQuickLinkCls =
		"inline-flex items-center n-book text-[12px] leading-[1.6] text-white transition-colors hover:text-white/80";

	const mobileSocialLinkCls =
		"inline-flex items-center gap-2.5 n-book text-[13px] leading-[1.4] text-white transition-colors hover:text-white/80";

	const mobileSocials = [
		socialLeftCol[0],
		{
			label: "Twitter/X",
			href: "https://x.com/",
			iconSrc: "/images/twitter.svg",
		},
		socialLeftCol[1],
		socialRightCol[1],
	];

	const renderDot = () => (
		<span
			aria-hidden="true"
			className="h-[3px] w-[3px] shrink-0 rounded-full bg-white"
		/>
	);

	return (
		<footer className="relative bg-[#8F8183] text-white sm:hidden">
			<Container className="relative px-6 pb-4 pt-12">
				{/* Top watermark */}
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-x-0 top-0 flex justify-center overflow-hidden"
				>
					<Image
						src="/images/Group%204.svg"
						alt=""
						width={344}
						height={193}
						className="h-auto w-[200px] -translate-y-[45%] select-none object-contain opacity-40"
					/>
				</div>

				<div className="relative z-10 flex w-full min-w-0 flex-col">
					{/* 01 — Brand */}
					<div className="flex flex-col items-center text-center">
						<Image
							src="/images/Logo1.svg"
							alt="The Guardians Real Estate Advisory"
							width={275}
							height={75}
							className="h-auto w-[220px] max-w-full object-contain"
						/>

						<h2 className="mt-7 w-full n-bold text-[clamp(20px,6vw,30px)] leading-[1.12] tracking-[0.01em]">
							<span className="block">Have a vision for</span>

							<span className="block">your next move?</span>

							<span className="block text-[#BCBDC0]">
								Let&apos;s build it together.
							</span>
						</h2>

						<Link
							href="/contact"
							className="group mt-6 inline-flex min-h-[36px] items-center justify-center gap-3 border border-white px-5 py-2 n-bold text-[13px] leading-none text-white transition-colors hover:bg-white hover:text-neutral-900"
						>
							Get In Touch
							<IconArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
						</Link>
					</div>

					{/* 02 — Location */}
					<section className="mt-8 w-full min-w-0">
						<h3 className={mobileSectionTitleCls}>Location</h3>

						<ul className="mt-2 w-full min-w-0 list-none p-0 n-book text-[13px] leading-[1.4]">
							{locations.map((city) => (
								<FooterAccordionItem
									key={city.label}
									label={city.label}
									isOpen={openLocation === city.label}
									onToggle={() =>
										setOpenLocation((prev) =>
											prev === city.label ? null : city.label,
										)
									}
								>
									<p className="py-3 text-left n-book text-[12px] leading-[1.6] text-white">
										{city.address}
									</p>
								</FooterAccordionItem>
							))}
						</ul>
					</section>

					{/* 03 — Quick Links */}
					<section className="mt-8 w-full min-w-0">
						<h3 className={mobileSectionTitleCls}>Quick Links</h3>

						<div className="mt-3 flex flex-col items-center gap-1.5">
							{/* First row */}
							<div className="flex w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5">
								<Link href="/about" className={mobileQuickLinkCls}>
									About
								</Link>

								{renderDot()}

								<Link href="/our-brand" className={mobileQuickLinkCls}>
									Brands
								</Link>

								{renderDot()}

								<Link href="/services" className={mobileQuickLinkCls}>
									Services
								</Link>

								{renderDot()}

								<Link href="/projects" className={mobileQuickLinkCls}>
									Projects
								</Link>
							</div>

							{/* Second row */}
							<div className="flex w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5">
								<Link href="/partners" className={mobileQuickLinkCls}>
									Partners &amp; Clients
								</Link>

								{renderDot()}

								<Link href="/career" className={mobileQuickLinkCls}>
									Career
								</Link>

								{renderDot()}

								<FooterPopoverDropdown label="Media" items={footerMediaItems} />
							</div>
						</div>
					</section>

					{/* 04 — Have Queries */}
					<section className="mt-8 w-full min-w-0">
						<h3 className={mobileSectionTitleCls}>Have Queries?</h3>

						<ul className="mt-2 w-full min-w-0 list-none p-0 n-book text-[13px] leading-[1.4]">
							{CONTACT_ENQUIRIES.map((query) => (
								<FooterAccordionItem
									key={query.label}
									label={query.label}
									isOpen={openQuery === query.label}
									panelClassName="max-h-64 opacity-100"
									onToggle={() =>
										setOpenQuery((prev) =>
											prev === query.label ? null : query.label,
										)
									}
								>
									<div className="flex min-w-0 flex-col gap-2 py-3 text-left">
										{query.email && (
											<a
												href={`mailto:${query.email}`}
												className={cn(
													footerEnquiryLinkCls,
													"min-w-0 break-all",
												)}
											>
												<ContactEnquiryEmailIcon />

												<span>{query.email}</span>
											</a>
										)}

										{query.phones.map((phone, phoneIdx) => (
											<a
												key={`${phone.telHref}-${phoneIdx}`}
												href={phone.telHref}
												className={footerEnquiryLinkCls}
											>
												<ContactEnquiryPhoneIcon />

												{phone.display}
											</a>
										))}
									</div>
								</FooterAccordionItem>
							))}
						</ul>
					</section>

					{/* 05 — Social */}
					<section className="mt-8 w-full min-w-0">
						<h3 className={mobileSectionTitleCls}>Social</h3>

						<ul className="mx-auto mt-4 grid w-fit max-w-full grid-cols-2 gap-x-8 gap-y-3">
							{mobileSocials.map(({ label, href, iconSrc }) => (
								<li key={label}>
									<Link
										href={href}
										target="_blank"
										rel="noopener noreferrer"
										className={mobileSocialLinkCls}
									>
										<Image
											src={iconSrc}
											alt=""
											width={24}
											height={24}
											className="h-6 w-6 shrink-0 object-contain"
										/>

										<span>{label}</span>
									</Link>
								</li>
							))}
						</ul>
					</section>

					{/* 06 — Copyright */}
					<div className="mt-8 border-t border-white/50 pt-3">
						<p className="text-center n-reg text-[11px] leading-[1.5] text-white">
							© 2027 The Guardians. All rights reserved.
						</p>
					</div>
				</div>
			</Container>
		</footer>
	);
}

function DesktopFooter() {
	const [openLocation, setOpenLocation] = useState<string | null>(null);
	const [openQuery, setOpenQuery] = useState<string | null>(null);
	return (
		<footer className="relative hidden bg-[#8F8183] text-white sm:block">
			{/* Horizontal inset + max width: shared <Container>. Vertical rhythm: outer py + grid py-4. */}
			<Container className="relative !px-8 pb-4 pt-12">
				{/* Watermark — Guardian logo mark, bottom-left of the brand column area */}
				<div
					className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
					aria-hidden
				>
					<Image
						src="/images/Group%204.svg"
						alt=""
						width={344}
						height={193}
						sizes="(max-width: 640px) 80vw, (max-width: 1024px) 36vw, 22rem"
						className="absolute bottom-0 left-1/2 h-auto w-[clamp(160px,26vw,22rem)] -translate-x-1/2 select-none object-contain object-bottom-left opacity-90 sm:left-[27%] sm:translate-x-0"
					/>
				</div>

				<div className="relative z-10">
					{/*
					 * 12-column grid: 5 + 3 + 4 — third column absorbs former Figma “trailing”
					 * column so content aligns to the container edge (no dead column on the right).
					 */}
					<div
						className={cn(
							"grid grid-cols-2 items-stretch gap-x-6 gap-y-8 sm:gap-8",
							"lg:grid-cols-12 lg:items-start lg:gap-x-8 lg:gap-y-0 lg:pt-4",
							"xl:gap-x-14 mt-2 md:mt-3",
						)}
					>
						{/* ── Column 1: brand ────────────────────────────────────────── */}
						<div
							className={cn(
								"flex min-w-0 flex-col items-center gap-4 text-center",
								"sm:items-start sm:gap-5 sm:text-left",
								"col-span-2 lg:col-span-6",
							)}
						>
							{/* Logo — Figma natural SVG 223×60, displayed at 178×48 (80 %) */}
							<Image
								src="/images/Logo1.svg"
								alt="The Guardians Real Estate Advisory"
								width={275}
								height={75}
								className="h-auto w-[min(78vw,275px)] shrink-0 object-contain object-left sm:w-auto"
								priority={false}
							/>

							{/*
							 * Headline — Figma:
							 *   "Lorem Ipsum Dolor? Let's" → Nexa Book (#BCBDC0, muted)
							 *   "Collaborate."             → Nexa Bold (#F7F7F7, bright)
							 * Two visual lines; natural wrap at this font size + column width.
							 */}
							<h2
								className={cn(
									"n-bold max-w-[min(100%,26rem)] text-balance text-white",
									"text-[clamp(1.35rem,4.8vw,1.85rem)] leading-[1.12]",
									"sm:mt-6 sm:text-[clamp(1.5rem,4.5vw,2.25rem)] sm:leading-[1.1]",
									"md:fs-42 md:lh-42 md:leading-[1.1]",
								)}
							>
								Have a vision for your next move?{" "}
								<span className="text-[#BCBDC0]">
									Let&apos;s build it together.
								</span>
							</h2>

							{/*
							 * CTA — Figma: outline border, white, Nexa Bold (all Figma CTAs use weight 700).
							 * Same outline-button pattern as Frame 62 "Explore More" button.
							 */}
							<Link
								href="/contact"
								className={cn(
									"group mt-3 inline-flex w-fit max-w-full shrink-0 items-center justify-center gap-2 uppercase leading-none",
									"border border-white bg-transparent py-2 n-bold text-[11px] text-white",
									"transition-colors hover:bg-white hover:text-neutral-900",
									"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
									"md:w-fit md:gap-2.5 md:py-3 md:text-sm md:fs-16",
									"px-4 py-2.5",
								)}
							>
								Get In Touch
								<IconArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:h-3.5 md:w-3.5" />
							</Link>
						</div>

						{/* ── Column 2: Location + Social ────────────────────────────── */}
						<div
							className={cn(
								"flex min-h-full min-w-0 flex-col items-center gap-6 text-center",
								"sm:items-stretch sm:text-left",
								"col-span-1 lg:col-span-3 lg:pt-2 lg:mr-8",
							)}
						>
							{/* Location */}
							<div className="w-full min-w-0">
								<h3 className={sectionTitleCls}>Location</h3>
								<ul className={dropdownListCls}>
									{locations.map((city) => (
										<FooterAccordionItem
											key={city.label}
											label={city.label}
											isOpen={openLocation === city.label}
											onToggle={() =>
												setOpenLocation(
													openLocation === city.label ? null : city.label,
												)
											}
										>
											<p className="fs-10 md:fs-12 py-3 text-white">
												{city.address}
											</p>
										</FooterAccordionItem>
									))}
								</ul>
							</div>

							{/* Social — two sub-columns: left (Facebook, Instagram) | right (Twitter/X, LinkedIn) */}
							<div className={footerBottomSectionCls}>
								<h3 className={sectionTitleCls}>Social</h3>
								<div className="mx-auto mt-3 flex w-fit max-w-full items-start justify-center gap-8 sm:mx-0 sm:justify-start">
									<ul className="flex flex-col items-start gap-2">
										{socialLeftCol.map(({ label, href, iconSrc }) => (
											<li key={label}>
												<Link
													href={href}
													className="inline-flex items-center gap-2 whitespace-nowrap n-book text-[12px] leading-[1.35] text-white transition-colors hover:text-white/80 sm:fs-14"
													target="_blank"
													rel="noopener noreferrer"
												>
													<Image
														src={iconSrc}
														alt=""
														width={14}
														height={14}
														className="h-3.5 w-3.5 shrink-0"
													/>
													{label}
												</Link>
											</li>
										))}
									</ul>
									<ul className="flex flex-col items-start gap-2">
										{socialRightCol.map(({ label, href, iconSrc }) => (
											<li key={label}>
												<Link
													href={href}
													className="inline-flex items-center gap-2 whitespace-nowrap n-book text-[12px] leading-[1.35] text-white transition-colors hover:text-white/80 sm:fs-14"
													target="_blank"
													rel="noopener noreferrer"
												>
													<Image
														src={iconSrc}
														alt=""
														width={14}
														height={14}
														className="h-3.5 w-3.5 shrink-0"
													/>
													{label}
												</Link>
											</li>
										))}
									</ul>
								</div>
							</div>
						</div>

						{/* ── Column 3: Have queries + Quick links ───────────────────── */}
						<div
							className={cn(
								"flex min-h-full min-w-0 flex-col items-center gap-6 text-center lg:ml-8",
								"sm:items-stretch sm:text-left",
								"col-span-1 lg:col-span-3 lg:pt-2",
							)}
						>
							{/* Have queries */}
							<div className="w-full min-w-0">
								<h3 className={sectionTitleCls}>Have queries?</h3>
								<ul className={dropdownListCls}>
									{CONTACT_ENQUIRIES.map((query) => (
										<FooterAccordionItem
											key={query.label}
											label={query.label}
											isOpen={openQuery === query.label}
											panelClassName={queriesAccordionOpenCls}
											onToggle={() =>
												setOpenQuery(
													openQuery === query.label ? null : query.label,
												)
											}
										>
											<div className="flex flex-col gap-2 py-3">
												{query.email ? (
													<a
														href={`mailto:${query.email}`}
														className={footerEnquiryLinkCls}
													>
														<ContactEnquiryEmailIcon />
														{query.email}
													</a>
												) : null}
												{query.phones.map((phone, phoneIdx) => (
													<a
														key={`${phone.telHref}-${phoneIdx}`}
														href={phone.telHref}
														className={footerEnquiryLinkCls}
													>
														<ContactEnquiryPhoneIcon />
														{phone.display}
													</a>
												))}
											</div>
										</FooterAccordionItem>
									))}
								</ul>
							</div>

							{/* Quick links */}
							<div className={footerBottomSectionCls}>
								<h3 className={sectionTitleCls}>Quick links</h3>

								{/* Mobile: clean 2-column grid. Desktop/tablet: original row layout. */}
								<div
									className="
	mt-3
	flex
	flex-col
	items-center
	gap-2.5
	text-center

	sm:mt-2
	sm:items-start
	sm:justify-center
	sm:gap-1
"
								>
									{/* Mobile links */}
									<Link
										href="/about"
										className="n-book text-[13px] leading-[1.6] text-white transition-colors hover:text-white/80 sm:hidden"
									>
										About
									</Link>

									<Link
										href="/our-brand"
										className="n-book text-[13px] leading-[1.6] text-white transition-colors hover:text-white/80 sm:hidden"
									>
										Brands
									</Link>

									<Link
										href="/services"
										className="n-book text-[13px] leading-[1.6] text-white transition-colors hover:text-white/80 sm:hidden"
									>
										Services
									</Link>

									<Link
										href="/global-network"
										className="n-book text-[13px] leading-[1.6] text-white transition-colors hover:text-white/80 sm:hidden"
									>
										Global Networks
									</Link>

									<div className="sm:hidden">
										<FooterPopoverDropdown
											label="Media"
											items={footerMediaItems}
										/>
									</div>

									<Link
										href="/career"
										className="n-book text-[13px] leading-[1.6] text-white transition-colors hover:text-white/80 sm:hidden"
									>
										Career
									</Link>

									<Link
										href="/partners"
										className="n-book text-[13px] leading-[1.6] text-white transition-colors hover:text-white/80 sm:hidden"
									>
										Partners & Clients
									</Link>

									{/* Desktop/tablet original layout */}
									<div className="hidden sm:block">
										<QuickLinkRow
											items={[
												{ label: "About", href: "/about", showDot: false },
												{ label: "Brands", href: "/our-brand" },
												{ label: "Services", href: "/services" },
											]}
										/>
									</div>

									<div className="hidden flex-wrap items-center gap-x-4 gap-y-1.5 n-book text-[13px] leading-[1.7] sm:flex">
										<Link
											href="/global-network"
											className="inline-flex items-center text-white transition-colors hover:text-white/80"
										>
											Global Networks
										</Link>

										<span
											className="inline-block h-[3px] w-[3px] shrink-0 rounded-full bg-white"
											aria-hidden
										/>

										<FooterPopoverDropdown
											label="Media"
											items={footerMediaItems}
										/>
									</div>

									<div className="hidden sm:block">
										<QuickLinkRow
											items={[
												{ label: "Career", href: "/career", showDot: false },
												{ label: "Partners & Clients", href: "/partners" },
											]}
										/>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* ── Copyright ──────────────────────────────────────────────────── */}
					<div className="mt-8 border-t border-white/50 pt-5 sm:mt-10 sm:pt-3">
						<p className="text-center n-reg text-[11px] fw-300 text-white leading-[1.4] sm:fs-14 sm:lh-20 sm:leading-relaxed">
							© 2026 The Guardians. All rights reserved.
						</p>
					</div>
				</div>
			</Container>
		</footer>
	);
}

export function Footer() {
	return (
		<>
			<MobileFooter />
			<DesktopFooter />
		</>
	);
}
