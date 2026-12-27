import type { Locale } from "@/content/company";

const en = {
  nav: { about: "About", services: "Services", portfolio: "Projects", faq: "Questions", contact: "Contact", menu: "Menu", other: "தமிழ்" },
  meta: {
    title: "SRT Constructions | Builders and Interiors in Chennai",
    description: "Homes, offices, shops and interiors in Chennai. SRT Constructions plans, builds and finishes your project. Call or WhatsApp +91 80568 80272.",
  },
  hero: { eyebrow: "Construction and interiors, Chennai", headline: "Where strength meets reliability.", text: "We build homes and commercial spaces, and we finish them inside.", call: "WhatsApp us", see: "See our projects", steps: ["Land", "Foundation", "Structure", "Finished home"], note: "Illustration" },
  heads: { about: ["About", "SRT."], services: ["Our", "services."], portfolio: ["Our", "projects."], faq: ["Common", "questions."], contact: ["Talk", "to us."], bridge: ["From blueprint", "to reality."], cta: ["Ready to", "break ground?"] },
  home: {
    bridgeText: "We prepare floor plans, elevations, joinery drawings and 3D views, so you can see the result before work starts. Then we manage the work on site.",
    aboutTitle: "One company for the building and the interior",
    aboutText: "SRT Constructions works on residential and commercial projects, interior decoration and project management. You deal with one company from the drawings to the finished room.",
    servicesTitle: "What we do",
    projectsTitle: "Recent projects",
    allProjects: "All projects",
    ctaText: "Tell us the place, the size and what you need. We will talk it through with you.",
    ctaButton: "Contact us",
  },
  about: {
    lead: "We are a construction company in Chennai. We work on homes, offices, shops and their interiors, led by our Managing Director, D Thasin Basha.",
    visionTitle: "Our vision",
    vision: "To build enduring structures and create inspiring spaces that enhance the lives of our clients and the communities we serve.",
    missionTitle: "Our mission",
    mission: "To provide high-quality construction services through a commitment to craftsmanship, integrity and customer satisfaction.",
    valuesTitle: "How we work",
    values: [
      { title: "Your needs come first", text: "We plan around how you will use the space, and we work with you to get there." },
      { title: "Attention to detail", text: "We prepare drawings and 3D views, so you can see the result before work starts." },
      { title: "Responsible materials", text: "We look for energy-saving designs and materials that are kinder to the environment." },
    ],
  },
  services: {
    title: "Services",
    lead: "From a new house to a finished office floor.",
    items: [
      { title: "Residential construction", text: "Custom homes, apartments and renovations, planned around your family and your plot.", image: "design-house-73", design: true },
      { title: "Commercial construction", text: "Offices, retail spaces and other commercial buildings, designed and built with you.", image: "design-commercial", design: true },
      { title: "Interior decoration", text: "Receptions, offices, resort rooms, kitchens and living spaces, with joinery, ceilings and lighting.", image: "intelizign-boardroom", design: false },
      { title: "Drawings and project management", text: "Floor plans, elevations, joinery drawings and 3D views, then management of the work on site.", image: "drawing-joinery", design: true },
    ],
  },
  portfolio: { title: "Projects", lead: "A selection of our work. Pictures marked “3D design view” show the design, not a photo of the finished room.", completed: "Completed", ongoing: "In progress", photo: "Site photo", design: "3D design view", designsTitle: "Designs from our drawing board", designsText: "3D views we prepared for homes and commercial buildings.", place: "Place", work: "Work", status: "Status", back: "All projects", ask: "Ask about a similar project" },
  faq: {
    title: "Questions",
    lead: "Short answers before you call.",
    items: [
      { q: "What kind of projects do you take?", a: "Homes, apartments, offices, shops, hotels and resorts: new construction, renovation and interiors." },
      { q: "Do you do interiors without building work?", a: "Yes. Several of our projects are interiors only, such as the Intelizign office and the Precision Infomatic reception." },
      { q: "Can I see the design before work starts?", a: "Yes. We prepare floor plans, elevations and 3D views." },
      { q: "Where do you work?", a: "We are based in Palavakkam, Chennai. Most of our projects are in Chennai, and we have also worked in Mahabalipuram and Dharmapuri." },
      { q: "What should I send to get a quotation?", a: "The place, the size of the plot or room, what you want done and any drawings or photos you have. WhatsApp is easiest." },
    ],
  },
  contact: {
    lead: "Call, WhatsApp or email. You can also fill this in: it opens WhatsApp with your message ready to send.",
    phone: "Phone and WhatsApp", email: "Email", address: "Office",
    addressText: "No. 119/A, Karunanidhi Beach Road,\nPalkalai Nagar, Palavakkam,\nChennai 600041", map: "Open in Google Maps",
    name: "Your name", type: "Type of project", types: ["New house", "Renovation", "Office or shop", "Interiors only", "Something else"], place: "Place", message: "What do you need?", send: "Open WhatsApp", sendEmail: "Send as email instead",
    greeting: "Hello SRT Constructions, I would like to discuss a project.",
  },
  footer: { text: "Construction and interiors in Chennai.", note: "The opening film and the building-site pictures are illustrations. Project pictures say what they are.", rights: "All rights reserved." },
  notFound: "This page does not exist.",
};

export type Dictionary = typeof en;

const ta: Dictionary = {
  nav: { about: "எங்களைப் பற்றி", services: "சேவைகள்", portfolio: "திட்டங்கள்", faq: "கேள்விகள்", contact: "தொடர்பு", menu: "மெனு", other: "English" },
  meta: {
    title: "SRT Constructions | சென்னையில் கட்டுமானம் மற்றும் உள் அலங்காரம்",
    description: "சென்னையில் வீடுகள், அலுவலகங்கள், கடைகள் மற்றும் உள் அலங்காரம். அழைக்கவும் அல்லது WhatsApp செய்யவும்: +91 80568 80272.",
  },
  hero: { eyebrow: "கட்டுமானம் மற்றும் உள் அலங்காரம், சென்னை", headline: "வலிமையும் நம்பகத்தன்மையும் சந்திக்கும் இடம்.", text: "வீடுகளையும் வணிக இடங்களையும் கட்டுகிறோம்; உள் அலங்காரத்தையும் செய்து முடிக்கிறோம்.", call: "WhatsApp செய்யுங்கள்", see: "எங்கள் திட்டங்கள்", steps: ["நிலம்", "அடித்தளம்", "கட்டமைப்பு", "முடிந்த வீடு"], note: "விளக்கப்படம்" },
  heads: { about: ["SRT", "பற்றி."], services: ["எங்கள்", "சேவைகள்."], portfolio: ["எங்கள்", "திட்டங்கள்."], faq: ["பொதுவான", "கேள்விகள்."], contact: ["எங்களுடன்", "பேசுங்கள்."], bridge: ["வரைபடம் முதல்", "கட்டடம் வரை."], cta: ["கட்டத்", "தயாரா?"] },
  home: {
    bridgeText: "தள வரைபடம், முகப்பு, மர வேலை வரைபடம், 3D காட்சி ஆகியவற்றைத் தயாரிக்கிறோம்; வேலை தொடங்கும் முன்பே முடிவைப் பார்க்கலாம். பின்னர் தளத்தில் வேலையை மேலாண்மை செய்கிறோம்.",
    aboutTitle: "கட்டடத்துக்கும் உள் அலங்காரத்துக்கும் ஒரே நிறுவனம்",
    aboutText: "SRT Constructions குடியிருப்பு மற்றும் வணிகக் கட்டுமானம், உள் அலங்காரம், திட்ட மேலாண்மை ஆகியவற்றைச் செய்கிறது. வரைபடம் முதல் முடிக்கப்பட்ட அறை வரை ஒரே நிறுவனத்துடன் பேசினால் போதும்.",
    servicesTitle: "எங்கள் பணிகள்",
    projectsTitle: "சமீபத்திய திட்டங்கள்",
    allProjects: "அனைத்துத் திட்டங்கள்",
    ctaText: "இடம், அளவு, தேவை ஆகியவற்றைச் சொல்லுங்கள். உங்களுடன் பேசித் திட்டமிடுவோம்.",
    ctaButton: "தொடர்பு கொள்ளுங்கள்",
  },
  about: {
    lead: "நாங்கள் சென்னையில் உள்ள கட்டுமான நிறுவனம். வீடுகள், அலுவலகங்கள், கடைகள் மற்றும் அவற்றின் உள் அலங்காரத்தைச் செய்கிறோம். நிர்வாக இயக்குநர்: D Thasin Basha.",
    visionTitle: "எங்கள் நோக்கு",
    vision: "நீடித்து நிற்கும் கட்டடங்களையும், வாடிக்கையாளர்கள் மற்றும் சமூகத்தின் வாழ்க்கையை மேம்படுத்தும் இடங்களையும் உருவாக்குவது.",
    missionTitle: "எங்கள் பணி",
    mission: "கைத்திறன், நேர்மை, வாடிக்கையாளர் திருப்தி ஆகியவற்றுடன் தரமான கட்டுமானச் சேவை வழங்குவது.",
    valuesTitle: "நாங்கள் வேலை செய்யும் முறை",
    values: [
      { title: "உங்கள் தேவையே முதலில்", text: "நீங்கள் இடத்தை எப்படிப் பயன்படுத்துவீர்கள் என்பதை வைத்துத் திட்டமிடுகிறோம்." },
      { title: "நுணுக்கமான கவனம்", text: "வரைபடங்களும் 3D காட்சிகளும் தயாரிக்கிறோம்; வேலை தொடங்கும் முன்பே முடிவைப் பார்க்கலாம்." },
      { title: "பொறுப்பான பொருட்கள்", text: "ஆற்றலைச் சேமிக்கும் வடிவமைப்பையும் சுற்றுச்சூழலுக்கு உகந்த பொருட்களையும் நாடுகிறோம்." },
    ],
  },
  services: {
    title: "சேவைகள்",
    lead: "புதிய வீடு முதல் முடிக்கப்பட்ட அலுவலகம் வரை.",
    items: [
      { title: "குடியிருப்புக் கட்டுமானம்", text: "உங்கள் குடும்பத்துக்கும் மனைக்கும் ஏற்ற வீடுகள், அடுக்குமாடிகள், புதுப்பிப்பு.", image: "design-house-73", design: true },
      { title: "வணிகக் கட்டுமானம்", text: "அலுவலகங்கள், கடைகள் மற்றும் பிற வணிகக் கட்டடங்கள்.", image: "design-commercial", design: true },
      { title: "உள் அலங்காரம்", text: "வரவேற்பறை, அலுவலகம், ரிசார்ட் அறை, சமையலறை, வரவேற்பு அறை; மர வேலை, கூரை, விளக்குகளுடன்.", image: "intelizign-boardroom", design: false },
      { title: "வரைபடம் மற்றும் திட்ட மேலாண்மை", text: "தள வரைபடம், முகப்பு, மர வேலை வரைபடம், 3D காட்சி; பின்னர் தளத்தில் வேலை மேலாண்மை.", image: "drawing-joinery", design: true },
    ],
  },
  portfolio: { title: "திட்டங்கள்", lead: "எங்கள் பணிகளில் சில. “3D வடிவமைப்புக் காட்சி” என்று குறிக்கப்பட்ட படங்கள் வடிவமைப்பைக் காட்டுகின்றன; முடிக்கப்பட்ட அறையின் புகைப்படம் அல்ல.", completed: "முடிந்தது", ongoing: "நடைபெறுகிறது", photo: "தளப் புகைப்படம்", design: "3D வடிவமைப்புக் காட்சி", designsTitle: "எங்கள் வடிவமைப்புகள்", designsText: "வீடுகளுக்கும் வணிகக் கட்டடங்களுக்கும் நாங்கள் தயாரித்த 3D காட்சிகள்.", place: "இடம்", work: "பணி", status: "நிலை", back: "அனைத்துத் திட்டங்கள்", ask: "இதுபோன்ற திட்டம் பற்றிக் கேளுங்கள்" },
  faq: {
    title: "கேள்விகள்",
    lead: "அழைக்கும் முன் சுருக்கமான பதில்கள்.",
    items: [
      { q: "எந்த வகைத் திட்டங்களைச் செய்கிறீர்கள்?", a: "வீடு, அடுக்குமாடி, அலுவலகம், கடை, ஹோட்டல், ரிசார்ட்: புதிய கட்டுமானம், புதுப்பிப்பு, உள் அலங்காரம்." },
      { q: "உள் அலங்காரம் மட்டும் செய்வீர்களா?", a: "ஆம். Intelizign அலுவலகம், Precision Infomatic வரவேற்பறை போன்றவை உள் அலங்காரத் திட்டங்கள்." },
      { q: "வேலை தொடங்கும் முன் வடிவமைப்பைப் பார்க்கலாமா?", a: "ஆம். தள வரைபடம், முகப்பு, 3D காட்சி தயாரித்துத் தருகிறோம்." },
      { q: "எங்கு வேலை செய்கிறீர்கள்?", a: "எங்கள் அலுவலகம் சென்னை பாலவாக்கத்தில் உள்ளது. பெரும்பாலான திட்டங்கள் சென்னையில்; மகாபலிபுரம், தர்மபுரியிலும் பணி செய்துள்ளோம்." },
      { q: "மதிப்பீடு பெற என்ன அனுப்ப வேண்டும்?", a: "இடம், மனை அல்லது அறையின் அளவு, தேவை, இருந்தால் வரைபடம் அல்லது புகைப்படம். WhatsApp எளிது." },
    ],
  },
  contact: {
    lead: "அழைக்கவும், WhatsApp அல்லது மின்னஞ்சல் அனுப்பவும். இதை நிரப்பினால் உங்கள் செய்தியுடன் WhatsApp திறக்கும்.",
    phone: "தொலைபேசி மற்றும் WhatsApp", email: "மின்னஞ்சல்", address: "அலுவலகம்",
    addressText: "எண் 119/A, கருணாநிதி கடற்கரைச் சாலை,\nபல்கலை நகர், பாலவாக்கம்,\nசென்னை 600041", map: "Google Maps-இல் திறக்க",
    name: "உங்கள் பெயர்", type: "திட்ட வகை", types: ["புதிய வீடு", "புதுப்பிப்பு", "அலுவலகம் அல்லது கடை", "உள் அலங்காரம் மட்டும்", "வேறு"], place: "இடம்", message: "உங்கள் தேவை என்ன?", send: "WhatsApp திறக்க", sendEmail: "மின்னஞ்சலாக அனுப்ப",
    greeting: "வணக்கம் SRT Constructions, ஒரு திட்டம் பற்றிப் பேச விரும்புகிறேன்.",
  },
  footer: { text: "சென்னையில் கட்டுமானம் மற்றும் உள் அலங்காரம்.", note: "தொடக்கக் காட்சியும் கட்டுமானத் தளப் படங்களும் விளக்கப்படங்கள். திட்டப் படங்களில் அவை என்ன என்று குறிப்பிட்டுள்ளோம்.", rights: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை." },
  notFound: "இந்தப் பக்கம் இல்லை.",
};

export const getDictionary = (l: Locale): Dictionary => (l === "ta" ? ta : en);
