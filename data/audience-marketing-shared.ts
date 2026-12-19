import type {
	PartnerLogo,
	PartnersSectionContent,
} from "./audience-marketing-types";
import { partnerLogoFromGroup } from "./partners-logo-grid";

import { homePartnerLogoFromGroup } from "./partners-logo-grid";
import { PARTNERS_GRID_LOGOS } from "./partners-logo-grid";

export const CONTACT = "/contact" as const;
export const SERVICES = "/services" as const;
export const DEVELOPER_SERVICES = "/services" as const;

/** Project listing — pre-filtered by stage (see `app/(marketing)/projects/page.tsx`). */
export const PROJECTS_ONGOING = "/projects?stage=ongoing" as const;
export const PROJECTS_COMPLETED = "/projects?stage=completed" as const;

export const DEFAULT_HERO_CTA = {
	enquireHref: CONTACT,
	enquireLabel: "Enquire now",
} as const;

export const DEFAULT_READ_MORE = {
	readMoreHref: CONTACT,
	readMoreLabel: "Read more",
} as const;

export const DEFAULT_VIEW_MORE = {
	viewMoreHref: CONTACT,
	viewMoreLabel: "View more",
} as const;

export const DEFAULT_KNOW_MORE = {
	knowMoreHref: CONTACT,
	knowMoreLabel: "Explore More",
} as const;

// /** Home marquee row 1 — Group 29.svg to Group 39.svg */
// export const DEV_PARTNER_ROW1: readonly PartnerLogo[] = [
// 	homePartnerLogoFromGroup(29),
// 	homePartnerLogoFromGroup(30),
// 	homePartnerLogoFromGroup(31),
// 	homePartnerLogoFromGroup(32),
// 	homePartnerLogoFromGroup(33),
// 	homePartnerLogoFromGroup(34),
// 	homePartnerLogoFromGroup(35),
// 	homePartnerLogoFromGroup(36),
// 	homePartnerLogoFromGroup(37),
// 	homePartnerLogoFromGroup(38),
// 	homePartnerLogoFromGroup(39),
// ];

// /** Home marquee row 2 — Group 40.svg to Group 50.svg */
// export const DEV_PARTNER_ROW2: readonly PartnerLogo[] = [
// 	homePartnerLogoFromGroup(40),
// 	homePartnerLogoFromGroup(42),
// 	homePartnerLogoFromGroup(43),
// 	homePartnerLogoFromGroup(44),
// 	homePartnerLogoFromGroup(45),
// 	homePartnerLogoFromGroup(47),
// 	homePartnerLogoFromGroup(48),
// 	homePartnerLogoFromGroup(49),
// 	homePartnerLogoFromGroup(50),
// ];

const featuredPartnerIds = [
	"group-79",
	"group-80", // Adani Realty, Prestige Group
	"group-78",
	"group-77", // Chandak, Godrej Properties
	"group-71",
	"group-82", // Piramal Realty, Dosti Realty
	"group-83",
	"group-57", // Runwal, The Wadhwa Group
	"group-76",
	"group-58", // MICL, Sunteck
	"group-36",
	"group-74", // Marathon, Crystal
];

const featuredRank = new Map(
	featuredPartnerIds.map((id, index) => [id, index]),
);
const unfeaturedRank = featuredPartnerIds.length;

const marqueeLogos = [...PARTNERS_GRID_LOGOS]
	.sort(
		(left, right) =>
			(featuredRank.get(left.id) ?? unfeaturedRank) -
			(featuredRank.get(right.id) ?? unfeaturedRank),
	)
	.map(({ id, src, name }) => {
		if (id === "group-74") {
			return {
				src: "/images/Colour%20logos/home-partner-logo/Group%2033.svg",
				alt: "Crystal",
			};
		}

		if (id === "group-81") {
			return {
				src: "/images/partners/logos/eleva-monochrome.svg",
				alt: "Eleva by Hiranandani",
			};
		}

		return { src, alt: name };
	});

export const DEV_PARTNER_ROW1: readonly PartnerLogo[] = marqueeLogos.filter(
	(_, index) => index % 2 === 0,
);

export const DEV_PARTNER_ROW2: readonly PartnerLogo[] = marqueeLogos.filter(
	(_, index) => index % 2 === 1,
);

export function partnersBand(
	headlineLine1: string,
	headlineLine2: string,
): PartnersSectionContent {
	return {
		headlineLine1,
		headlineLine2,
		row1: DEV_PARTNER_ROW1,
		row2: DEV_PARTNER_ROW2,
		closing: "…AND MANY MORE TO",
		ctaHref: "/partners",
		ctaLabel: "Explore More",
	};
}
