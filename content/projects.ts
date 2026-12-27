// Client, place, work type and status are copied from the title blocks in the company profile deck.
// Left out until the owner confirms the rights: Mahesh Babu, Chitra and JP Silks (another studio's
// watermark on the pictures) and the hospital theatre suite (stock photos in the deck).
import type { Locale } from "./company";

type Text = Record<Locale, string>;
export type Project = {
  slug: string;
  name: string;
  place: Text;
  work: Text;
  status: "completed" | "ongoing";
  /** photo = taken on site, design = 3D design view (always labelled) */
  kind: "photo" | "design";
  summary: Text;
  images: string[];
};

export const projects: Project[] = [
  {
    slug: "intelizign",
    name: "Intelizign",
    place: { en: "Chennai", ta: "சென்னை" },
    work: { en: "Corporate office interiors", ta: "அலுவலக உள் அலங்காரம்" },
    status: "completed",
    kind: "photo",
    summary: {
      en: "A full office fit-out: reception with a backlit timber logo wall, boardroom, training room and two open-plan workstation floors.",
      ta: "முழு அலுவலக உள் அலங்காரம்: ஒளியூட்டப்பட்ட மர லோகோ சுவருடன் வரவேற்பறை, கூட்ட அறை, பயிற்சி அறை, இரண்டு திறந்தவெளி பணியிடத் தளங்கள்.",
    },
    images: ["intelizign-reception", "intelizign-boardroom", "intelizign-workstations", "intelizign-training-room", "intelizign-open-office"],
  },
  {
    slug: "precision-infomatic",
    name: "Precision Infomatic",
    place: { en: "T. Nagar, Chennai", ta: "தி. நகர், சென்னை" },
    work: { en: "Reception interiors", ta: "வரவேற்பறை உள் அலங்காரம்" },
    status: "completed",
    kind: "photo",
    summary: {
      en: "Reception and waiting area with a backlit brand wall, timber-slat panelling and lounge seating.",
      ta: "ஒளியூட்டப்பட்ட பிராண்ட் சுவர், மரப் பட்டைப் பலகைகள், ஓய்வு இருக்கைகள் கொண்ட வரவேற்பு மற்றும் காத்திருப்புப் பகுதி.",
    },
    images: ["precision-infomatic"],
  },
  {
    slug: "sea-hawk",
    name: "Sea Hawk (SHAL)",
    place: { en: "Mannady, Chennai", ta: "மண்ணடி, சென்னை" },
    work: { en: "Office renovation", ta: "அலுவலகப் புதுப்பிப்பு" },
    status: "completed",
    kind: "photo",
    summary: {
      en: "Boardroom with a slatted timber ceiling, reception and an open workstation floor.",
      ta: "மரப் பட்டைக் கூரையுடன் கூட்ட அறை, வரவேற்பறை, திறந்தவெளி பணியிடம்.",
    },
    images: ["sea-hawk"],
  },
  {
    slug: "precision-group",
    name: "Precision Group",
    place: { en: "T. Nagar, Chennai", ta: "தி. நகர், சென்னை" },
    work: { en: "Office renovation", ta: "அலுவலகப் புதுப்பிப்பு" },
    status: "ongoing",
    kind: "photo",
    summary: {
      en: "Office renovation with glazed cabins, a breakout lounge and graphic feature walls.",
      ta: "கண்ணாடி அறைகள், ஓய்வுப் பகுதி, வரைகலைச் சுவர்கள் கொண்ட அலுவலகப் புதுப்பிப்பு.",
    },
    images: ["precision-group"],
  },
  {
    slug: "coral-beach-resorts",
    name: "Coral Beach Resorts",
    place: { en: "Mahabalipuram", ta: "மகாபலிபுரம்" },
    work: { en: "Resort interiors", ta: "ரிசார்ட் உள் அலங்காரம்" },
    status: "completed",
    kind: "design",
    summary: {
      en: "Guest room interiors in coastal colours, with a backlit shell wall and timber joinery.",
      ta: "கடற்கரை வண்ணங்களில் விருந்தினர் அறைகள்; ஒளியூட்டப்பட்ட சிப்பிச் சுவர் மற்றும் மர வேலைப்பாடு.",
    },
    images: ["coral-beach-resorts"],
  },
  {
    slug: "ahad-inn",
    name: "Ahad Inn",
    place: { en: "Triplicane, Chennai", ta: "திருவல்லிக்கேணி, சென்னை" },
    work: { en: "Hotel reception interiors", ta: "ஹோட்டல் வரவேற்பறை உள் அலங்காரம்" },
    status: "ongoing",
    kind: "design",
    summary: {
      en: "Reception and lounge with brown marble walls, fluted timber screens and a brass-trimmed desk.",
      ta: "பழுப்பு மார்பிள் சுவர்கள், மரத் திரைகள், பித்தளை விளிம்புடன் கூடிய மேசை கொண்ட வரவேற்பறை.",
    },
    images: ["ahad-inn"],
  },
];

export const designViews: { image: string; label: Text }[] = [
  { image: "design-house-73", label: { en: "Independent house", ta: "தனி வீடு" } },
  { image: "design-house-corner", label: { en: "Corner-plot house", ta: "மூலை மனை வீடு" } },
  { image: "design-commercial", label: { en: "Commercial building", ta: "வணிகக் கட்டடம்" } },
  { image: "design-living", label: { en: "Living room", ta: "வரவேற்பு அறை" } },
  { image: "design-dining", label: { en: "Dining and pooja", ta: "உணவு அறை மற்றும் பூஜை" } },
  { image: "design-kitchen", label: { en: "Kitchen", ta: "சமையலறை" } },
];
