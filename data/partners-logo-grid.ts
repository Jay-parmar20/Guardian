export type PartnersGridLogo = {
	id: string;
	name: string;
	src: string;
};

/** Colour partner logos — `Asset N.svg` matches legacy `Group N.png` numbering (+204). */
const colourLogo = (group: number) =>
	`/images/Colour%20logos/Asset%20${group + 204}.svg`;

const COLOUR_LOGO_FIRST_ASSET = 233;
const COLOUR_LOGO_LAST_ASSET = 287;

/** Display names for partners we can identify (remaining use generic alt text). */
const KNOWN_PARTNER_NAMES: Record<number, string> = {
	29: "Adani Realty",
	30: "Crystal",
	32: "Sheth Creators",
	33: "Godrej Properties",
	34: "Marathon",
	36: "Sunteck",
	37: "Integrated",
	38: "Piramal Realty",
	39: "Ashford",
	40: "Siddha",
	42: "Crescent",
	43: "Bhimjyani Realty",
	44: "Chandak",
	45: "Ashish Group",
	47: "Guru Prerna Corporation",
	48: "Sonam",
	49: "Tridhaatu",
	50: "ID Group",
};

/** Marquee / band row — same colour asset as partners grid for a legacy Group N. */
export function partnerLogoFromGroup(group: number): {
	src: string;
	alt: string;
} {
	return {
		src: colourLogo(group),
		alt: KNOWN_PARTNER_NAMES[group] ?? `Partner brand ${group}`,
	};
}

function buildPartnersGridLogos(): PartnersGridLogo[] {
	return Array.from(
		{ length: COLOUR_LOGO_LAST_ASSET - COLOUR_LOGO_FIRST_ASSET + 1 },
		(_, index) => {
			const asset = COLOUR_LOGO_FIRST_ASSET + index;
			const group = asset - 204;
			return {
				id: `group-${group}`,
				name: KNOWN_PARTNER_NAMES[group] ?? `Partner brand ${group}`,
				src: colourLogo(group),
			};
		},
	);
}

/** New Home page partner logos — Group 29.svg, Group 30.svg, etc. */
export function homePartnerLogoFromGroup(group: number): {
	src: string;
	alt: string;
} {
	return {
		src: `/images/Colour%20logos/home-partner-logo/Group%20${group}.svg`,
		alt: KNOWN_PARTNER_NAMES[group] ?? `Partner brand ${group}`,
	};
}

/** All colour logos in `public/images/Colour logos/` (Asset 233–287). */
// export const PARTNERS_GRID_LOGOS: readonly PartnersGridLogo[] =
// 	buildPartnersGridLogos();

const existingLogos = buildPartnersGridLogos();

const goelGangaLogo: PartnersGridLogo = {
	id: "goel-ganga-group",
	name: "Goel Ganga Group",
	src: "/images/partners/logos/goel-ganga-group.jpg",
};

const assetOrder = [
	283,
	284,
	282,
	286,
	287,
	261,
	275,
	277,
	280,
	278,
	272,
	273,
	260,
	259,
	253,
	254,
	255,
	256,
	262,
	258,
	252,
	251,
	250,
	249,
	248,
	245,
	247,
	246,
	244,
	268,
	257,
	goelGangaLogo,
	264,
	266,
	265,
	285,
	281,
	274,
	279,
	276,
	241,
	239,
	240,
	243,
	242,
	234,
	236,
	235,
	237,
	238,
	271,
	270,
	269,
	263,
	267,
	233, // Four Seasons, kept at the end
];

export const PARTNERS_GRID_LOGOS: readonly PartnersGridLogo[] = assetOrder.map(
	(asset) => {
		if (typeof asset === "number") {
			return existingLogos[asset - COLOUR_LOGO_FIRST_ASSET];
		}
		return asset;
	},
);
