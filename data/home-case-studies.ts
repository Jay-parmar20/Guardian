import { LOCAL_IMAGES } from "@/lib/local-images";

export type CaseStudy = {
  name: string;
  image: string;
  brand: string;
  logo?: string;
  objective: string;
  solutions: string[];
  results: string[];
};

export type CaseStudiesContent = {
  sectionTitle: string;
  readMoreHref: string;
  readMoreLabel: string;
  slides: CaseStudy[];
};

export const homeCaseStudies: CaseStudy[] = [
  {
    name: "Monte South, Byculla",
    brand: "Marathon",
    logo: "/images/Colour%20logos/Asset%20240.svg",
    image: LOCAL_IMAGES.caseMonteSouth,
    objective: "Revive sales at Monte South after a ten-year stall.",
    solutions: [
      "Ran three campaigns to bring buyers back to the project.",
      "Showed buyers how far construction had progressed.",
    ],
    results: ["4,219 Walk-ins", "162 Bookings", "INR 622 Cr. Revenue"],
  },
  {
    name: "Galaxy Maplewoods, Airoli",
    brand: "Sai Proviso Galaxy",
    image: "/images/Developer/case-studies/Maplewoods.png",
    objective: "Position a residential project in an area known for its offices and commercial properties.",
    solutions: [
      "Highlighted the area's potential for residential growth.",
      "Showed how the project filled a gap in Airoli’s housing market.",
    ],
    results: ["1,038 Walk-ins", "356 Bookings", "INR 292 Cr. Revenue"],
  },
  {
    name: "Aaradhya High Park, Dahisar",
    brand: "MICL",
    logo: "/images/Colour%20logos/Asset%20280.svg",
    image: LOCAL_IMAGES.caseMICL,
    objective: "Generate a high volume of bookings at launch.",
    solutions: [
      "Organised a large launch event.",
      "Reached buyers through a broad network of channel partners.",
      "Coordinated the launch campaign across media channels.",
    ],
    results: ["7,700 Walk-ins", "961 Bookings", "INR 798 Cr. Revenue"],
  },
  {
    name: "One Avighna Park, Parel",
    brand: "Avighna",
    logo: "/images/Colour%20logos/Asset%20274.svg",
    image: LOCAL_IMAGES.caseOneAvighna,
    objective: "Rebuild demand for high-value residences during the pandemic.",
    solutions: [
      "Expanded outreach to channel partners.",
      "Updated the project’s positioning and visual identity.",
    ],
    results: ["3,957 Walk-ins", "271 Bookings", "INR 2,632 Cr+ Revenue"],
  },
  {
    name: "One Marina, Marine Lines",
    brand: "One Marina",
    image: LOCAL_IMAGES.caseOneMarina,
    objective: "Increase both sales volume and value for One Marina.",
    solutions: [
      "Refined the offer for prospective buyers.",
      "Developed a new access road.",
      "Focused the sales effort on the most relevant buyers.",
    ],
    results: ["2,971 Walk-ins", "145 Bookings", "INR 833 Cr. Revenue"],
  },
  {
    name: "Prestige City, Mulund",
    brand: "Prestige Group",
    logo: "/images/Colour%20logos/Asset%20284.svg",
    image: LOCAL_IMAGES.casePrestigeCity,
    objective: "Help Prestige Group enter the Mumbai residential market.",
    solutions: [
      "Reviewed the sales strategy as inventory changed.",
      "Created campaigns for the Mumbai launch.",
    ],
    results: ["12,087+ Walk-ins", "1,065+ Bookings", "INR 2,180 Cr+ Revenue"],
  },
  {
    name: "Rivali Park, Borivali",
    brand: "CCI Projects",
    logo: "/images/Colour%20logos/Asset%20277.svg",
    image: LOCAL_IMAGES.caseRivaliPark,
    objective: "Launch a new phase after a decade of delays.",
    solutions: [
      "Introduced the Western Express H.A.V.E.N. campaign.",
      "Coordinated media coverage and distribution across the Mumbai Metropolitan Region.",
    ],
    results: ["2,695+ Walk-ins", "216+ Bookings", "INR 390 Cr. Revenue"],
  },
  {
    name: "25 Hour Life, Thane",
    brand: "Runwal",
    logo: "/images/Colour%20logos/Asset%20287.svg",
    image: LOCAL_IMAGES.caseRunwal,
    objective: "Promote a large mixed-use development in Thane.",
    solutions: [
      "Built the campaign around the idea of a 25 Hour Life.",
      "Engaged channel partners and offered a payment plan.",
    ],
    results: ["6,550 Walk-ins", "395 Bookings", "INR 417 Cr. Revenue"],
  },
  {
    name: "Silicon Valley, Powai",
    brand: "Kanakia",
    logo: "/images/Colour%20logos/Asset%20241.svg",
    image: LOCAL_IMAGES.caseSiliconValley,
    objective: "Sell more homes in less time.",
    solutions: [
      "Adjusted the sales strategy as inventory changed.",
      "Ran new marketing campaigns to increase demand.",
    ],
    results: ["9,181 Walk-ins", "497 Bookings", "INR 1,258 Cr. Revenue"],
  },
  {
    name: "Vasant Oasis & Vasant Blossom, Andheri",
    brand: "Vasant",
    image: LOCAL_IMAGES.caseVasant,
    objective: "Increase sales of ready-to-move-in homes in Andheri.",
    solutions: [
      "Expanded the sales team’s outreach.",
      "Ran frequent marketing campaigns to reach more buyers.",
    ],
    results: ["12,176 Walk-ins", "582 Bookings", "INR 1,127 Cr. Revenue"],
  },
  {
    name: "Sai Proviso Atlantis, Kharghar",
    brand: "Sai Proviso",
    image: LOCAL_IMAGES.caseAtlantis,
    objective: "Sell themed residences in Kharghar’s competitive, price-sensitive market.",
    solutions: [
      "Highlighted the location and the international living concept.",
      "Tailored the offer to local buyers’ budgets.",
    ],
    results: ["993 Walk-ins", "171 Bookings", "INR 76 Cr. Revenue"],
  },
  {
    name: "Dosti Greater Thane / 1 Mumbai, Kalher",
    brand: "Dosti Realty",
    logo: "/images/Colour%20logos/Asset%20286.svg",
    image: LOCAL_IMAGES.caseDostiMumbai,
    objective: "Attract buyers from across the Mumbai Metropolitan Region to a brownfield development.",
    solutions: [
      "Launched the accessible metro-living campaign with Anil Kapoor.",
      "Partnered with 12 brands and sold through a 25,000 sq. ft. experience centre in BKC.",
    ],
    results: ["50,000+ Leads", "7,500+ Walk-ins", "2,500+ EOIs", "INR 900 Cr+ Order Book"],
  },
];
