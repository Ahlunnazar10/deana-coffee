import type {
	BlogPost,
	ComplianceDoc,
	HarvestEntry,
	Inquiry,
	Product,
	QCStep,
	Testimonial,
	User,
} from "./types";

export const WHATSAPP_NUMBER = "6282136844579";

export const COMPANY_INFO = {
	name: "PT Deana Coffee Indonesia",
	address:
		"Jl. Bupara IV, Kp. Bumi Palasari Raya, No, B7, Palasari, Cibiru, Bandung 40615, Jawa Barat, Indonesia",
	phone: "+62 821-3684-4579",
	email: "info@deanacoffee.id",
	mapsEmbed:
		"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3584.274884546697!2d107.71534247454072!3d-6.9201424677309635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68dcd5ea093ce9%3A0x28f291f8fd08adc5!2sJl.%20Bupara%20IV%2C%20Palasari%2C%20Kec.%20Cibiru%2C%20Kota%20Bandung%2C%20Jawa%20Barat%2040615!5e1!3m2!1sid!2sid!4v1798035772439!5m2!1sid!2sid",
	socials: {
		instagram: "https://instagram.com/deanacoffee",
		tiktok: "https://tiktok.com/@deanacoffee",
		facebook: "https://facebook.com/deanacoffee",
		linkedin: "https://linkedin.com/company/deana-coffee",
		youtube: "https://youtube.com/@deanacoffee",
	},
};

const pexels = (id: number, w = 1200) =>
	`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const products: Product[] = [
	{
		name: "Arabica Java Preanger",
		slug: "java-preanger",
		category: "Arabica",
		origin: "Priangan, West Java",
		description:
			"Indonesia's most legendary Arabica, sourced from the Priangan (Preanger) region of West Java — renowned for its unique and elegant flavor. Each batch is carefully processed to ensure the highest standards of quality, delivering a rich and authentic coffee experience.",
		originStory:
			"On the slopes of the Priangan mountains in West Java, coffee has been grown since the Dutch colonial era of the 18th century. This region — once known as 'Preanger' — was among the first Arabica coffee hubs in Asia. The Typica variety planted here has adapted perfectly to the fertile volcanic soil and humid tropical climate, producing a complex flavor profile: floral, bright citrus, and a silky body.\n\nWe partner directly with 14 smallholder cooperatives at 1,200–1,500 masl, most of whom are third- and fourth-generation coffee farmers. Each harvest is selectively picked at peak ripeness (full red), then processed using traditional semi-wash or full-wash methods passed down through generations.\n\nTraceable from farm to container: every lot we ship can be traced back to its cooperative — and even to the specific plot where the beans were grown. We believe transparency is the foundation of long-term B2B trust.",
		specifications: [
			{ key: "Origin", value: "Priangan (Preanger), West Java" },
			{ key: "Process", value: "Semi-wash | Full-wash | Natural" },
			{ key: "Variety", value: "Typica | Sigararutang | S795" },
			{ key: "Screen Size", value: "15–18" },
			{ key: "Altitude", value: "1,200–1,500 msl" },
			{ key: "Defect Rate", value: "< 11 per 300g (Grade 1)" },
			{ key: "Moisture Content", value: "11–12%" },
			{ key: "Water Activity", value: "0.55–0.65 aw" },
			{ key: "Cupping Score", value: "83–87 (SCA)" },
			{ key: "MOQ", value: "100 kg" },
			{ key: "Packaging", value: "GrainPro bags, 60 kg jute sacks" },
			{ key: "Shipping Terms", value: "FOB Tanjung Priok | CIF available" },
		],
		images: [pexels(4157763), pexels(4129105)],
		videoUrl: "https://www.youtube.com/embed/14QY7jZ7Y3w",
		featured: true,
	},
	{
		name: "Arabica Wild Luwak Gayo",
		slug: "wild-luwak",
		category: "Arabica",
		origin: "Aceh Gayo, Sumatra",
		description:
			"High-quality wild Luwak coffee from Sumatra, ethically harvested from natural forests without harming animals. Exceptional taste and aroma, rich and distinctive, with strict quality control. Our farmers are government-trained and certified to process wild Luwak coffee.",
		originStory:
			"Wild Luwak coffee from the forests of Aceh Gayo is one of the rarest coffees in the world — not because of mass production, but because its natural process cannot be forced. Wild Asian palm civets (Paradoxurus hermaphroditus) select only the best ripe red cherries, consume them, and excrete beans that have been enzymatically fermented in their digestive tract. This unique fermentation transforms the bean's flavor profile: reducing acidity, adding complexity, and creating an exceptionally smooth body.\n\nWe work with 6 government-certified farmer groups in the Gayo highlands (1,100–1,400 masl), specially trained to collect wild civet droppings from the forest without disturbing the habitat. No civets are caged or force-fed — we harvest only what they leave behind naturally. Once collected, the beans are washed repeatedly, sun-dried, and sorted with rigorous standards.\n\nEach batch is accompanied by a certificate of authenticity and an independent laboratory report. Volume is limited: we can supply only 500–800 kg per year, depending on the season and forest conditions.",
		specifications: [
			{ key: "Origin", value: "Aceh Gayo, Sumatra" },
			{ key: "Process", value: "Wild Luwak Natural (enzymatic fermentation)" },
			{ key: "Variety", value: "Wild Luwak Arabica" },
			{ key: "Screen Size", value: "15+" },
			{ key: "Altitude", value: "1,100–1,400 msl" },
			{ key: "Defect Rate", value: "< 8 per 300g (Grade 1)" },
			{ key: "Moisture Content", value: "10–11%" },
			{ key: "Water Activity", value: "0.50–0.60 aw" },
			{ key: "Cupping Score", value: "85–89 (SCA)" },
			{
				key: "Ethical Certification",
				value: "Wild-harvested, no caged civets",
			},
			{ key: "MOQ", value: "5 kg (sample) | 50 kg (commercial)" },
			{ key: "Packaging", value: "Vacuum-sealed, 5 kg bags" },
			{ key: "Shipping Terms", value: "FOB Banda Aceh | CIF available" },
		],
		images: [pexels(4109740), pexels(38523136)],
		videoUrl: "https://www.youtube.com/embed/14QY7jZ7Y3w",
		featured: true,
	},
	{
		name: "Arabica Aceh Gayo",
		slug: "gayo",
		category: "Arabica",
		origin: "Aceh Gayo, Sumatra",
		description:
			"Premium Arabica from Aceh Gayo, Sumatra — a fine region known for its unique flavor profile. Grown by certified, well-trained farmers. Each batch is carefully processed to deliver a rich and authentic coffee experience.",
		originStory:
			"The Gayo highlands of Aceh are among Indonesia's finest Arabica-producing regions. Located at 1,200–1,600 masl with mineral-rich volcanic soil, the area creates ideal conditions for the Ateng variety (a local Catimor) that has adapted over decades. The signature Gayo flavor profile: earthy, herbal, thick body, with a long spicy finish — characteristics highly sought after by European and North American roasters.\n\nWe partner with the Baitul Qiradh Baburrayyan Cooperative and 3 other cooperatives managing more than 400 hectares of farmland around Lake Laut Tawar. Our farmers practice agroforestry: coffee is grown under the shade of pine and coral trees, maintaining ecosystem balance while improving bean quality. Processes we offer: semi-wash (wet-hulled / Giling Basah — the signature Sumatran method), full-wash, and natural.\n\nEvery lot is strictly controlled through multiple layers of mechanical and manual sorting. We also offer joint cupping sessions for buyers who want to verify the profile before committing to a full container order.",
		specifications: [
			{ key: "Origin", value: "Aceh Gayo, Sumatra" },
			{
				key: "Process",
				value: "Semi-wash (Giling Basah) | Full-wash | Natural",
			},
			{ key: "Variety", value: "Ateng (Catimor)" },
			{ key: "Screen Size", value: "15–17" },
			{ key: "Altitude", value: "1,200–1,600 msl" },
			{ key: "Defect Rate", value: "< 11 per 300g (Grade 1)" },
			{ key: "Moisture Content", value: "11.5–12.5%" },
			{ key: "Water Activity", value: "0.55–0.65 aw" },
			{ key: "Cupping Score", value: "82–86 (SCA)" },
			{ key: "MOQ", value: "300 kg" },
			{ key: "Packaging", value: "GrainPro bags, 60 kg jute sacks" },
			{ key: "Shipping Terms", value: "FOB Banda Aceh | CIF available" },
		],
		images: [pexels(38412662), pexels(3680132)],
		videoUrl: "https://www.youtube.com/embed/14QY7jZ7Y3w",
	},
	{
		name: "Robusta Temanggung",
		slug: "temanggung",
		category: "Robusta",
		origin: "Temanggung, Central Java",
		description:
			"Robusta coffee from Temanggung, Central Java, cultivated in fertile volcanic highlands. Sourced directly from local farmers and processed using the natural method to preserve origin character while maintaining consistency and reliability in every batch.",
		originStory:
			"Temanggung in Central Java is renowned as one of Indonesia's centers for high-quality Robusta. Unlike lowland Robusta, which often carries a harsh bitter taste, Temanggung Robusta is grown at 800–1,000 masl — high enough to produce a smoother bean with relatively lower caffeine and a creamy body favored by espresso-blend roasters and premium instant coffee producers.\n\nWe work directly with 9 farmer groups managing a combined 180 hectares of Robusta farms. Our process is natural (dry process): cherries are sun-dried with the fruit intact until moisture content reaches 11–12%, then hulled and sorted. This method preserves natural sweetness and reduces the bitterness often associated with lower-grade Robusta.\n\nOur Robusta is well suited for espresso blends (20–40% ratio), cold brew, and premium instant products. We offer high batch-to-batch consistency because all lots come from the same geographic region and are processed at a central facility we supervise.",
		specifications: [
			{ key: "Origin", value: "Temanggung, Central Java" },
			{ key: "Process", value: "Natural (dry process)" },
			{ key: "Variety", value: "Robusta BP-358" },
			{ key: "Screen Size", value: "15–16" },
			{ key: "Altitude", value: "800–1,000 msl" },
			{ key: "Defect Rate", value: "< 15 per 300g (Grade 1 Robusta)" },
			{ key: "Moisture Content", value: "11–12%" },
			{ key: "Water Activity", value: "0.60–0.70 aw" },
			{ key: "Caffeine Content", value: "2.0–2.4% (typical Robusta range)" },
			{ key: "MOQ", value: "1 MT (metric ton)" },
			{ key: "Packaging", value: "Jute sacks, 60 kg net" },
			{ key: "Shipping Terms", value: "FOB Semarang | CIF available" },
		],
		images: [pexels(36343666), pexels(35553036)],
		videoUrl: "https://www.youtube.com/embed/14QY7jZ7Y3w",
	},
];

export const blogPosts: BlogPost[] = [
	{
		title: "2026 Coffee Market Review: Global Specialty Price Trends",
		slug: "tinjauan-pasar-2026",
		category: "Market Review",
		author: "Deana Research",
		publishedAt: "2026-09-12",
		content: `<p>Over the past 14 months, global Arabica prices have strengthened by 32 percent. European roasters' demand for beans from Southeast Asia has risen sharply, especially varieties from Preanger and Gayo.</p><h2>Impact on exporters</h2><p>Indonesian green bean exports must be more transparent about specifications: screen size, moisture content, and post-harvest processing. International buyers increasingly demand traceability certification.</p><blockquote>A Copenhagen roastery now calls Gayo "the next Sumatra" in their 2026 purchasing brief.</blockquote><p>We recommend buyers establish long-term agreements with cooperatives to secure supply for the Q1 harvest season.</p>`,
		coverImage: pexels(35229818, 800),
	},
	{
		title: "Roasting Techniques for Gayo Beans: Elevating the Herbal Aroma",
		slug: "roasting-gayo",
		category: "Roasting Techniques",
		author: "Deana Research",
		publishedAt: "2026-07-04",
		content: `<p>Wet-hulled Gayo beans have a different cellular structure from washed Latin American Arabica. The early heat toward first crack needs to be pursued more slowly.</p><h2>Recommended profile</h2><ul><li>Drying phase: 96 °C, 4 minutes, full airflow</li><li>Development: 1:30–2:00 development ratio</li><li>Drop at a medium Agtron color, around 10 points lighter</li></ul><p>The result: a thick body, spicy finish, and the nutmeg aroma characteristic of the Aceh region.</p>`,
		coverImage: pexels(34977389, 800),
	},
	{
		title: "Preanger Farmer Stories: A Third Generation Guarding the Mountainside",
		slug: "cerita-petani-preanger",
		category: "Farmer Stories",
		author: "Deana Field Team",
		publishedAt: "2026-05-20",
		content: `<p>Mrs. Yuni (58) began working on her family's farm at the age of 12. Today she leads a cooperative of 140 farmers on the Preanger slopes.</p><blockquote>"Coffee is not just a commodity — coffee is identity. If my children don't want to continue, who will look after this land?"</blockquote><p>The traceability program we run with the cooperative ensures every sack can be traced back to its farm of origin — and farmers receive a fair price premium.</p>`,
		coverImage: pexels(34258683, 800),
	},
	{
		title: "Wild vs Farmed Luwak: Why We Choose Only Wild",
		slug: "luwak-liar-vs-budidaya",
		category: "Farmer Stories",
		author: "Deana Field Team",
		publishedAt: "2026-03-08",
		content: `<p>The wild luwak process is entirely different from the farmed one. We work only with Sumatran foraging communities that follow ethical protocols: never capturing, only collecting.</p><p>The lower caffeine content and distinctive smoky character emerge only from the natural fermentation inside a wild civet's digestive tract — a result that is difficult to replicate in captivity.</p>`,
		coverImage: pexels(33015766, 800),
	},
	{
		title: "Why Temanggung Robusta Belongs in Your Espresso Blend",
		slug: "robusta-temanggung-blending",
		category: "Roasting Techniques",
		author: "Deana Research",
		publishedAt: "2026-01-15",
		content: `<p>Robusta is not the enemy. Used at the right ratio, Temanggung Robusta delivers the thick crema and rich chocolate flavor that café chains look for.</p><h2>Proven test ratios</h2><p>70% Gayo Arabica + 30% Temanggung Robusta, roasted medium-dark — a balanced espresso: sweet, full-bodied, with a hint of sweet spice.</p>`,
		coverImage: pexels(31890552, 800),
	},
];

export const testimonials: Testimonial[] = [
	{
		name: "Marco Lindgren",
		company: "Nordic Roasters",
		country: "Sweden",
		role: "Head of Procurement",
		quote:
			"Deana's Gayo is the backbone of our signature menu. Consistent, traceable, and their team responds quickly to every RFQ.",
		logo: "https://ui-avatars.com/api/?name=Nordic+Roasters&background=586a57&color=fff&size=64",
	},
	{
		name: "Aiko Tanaka",
		company: "Kyoto Coffee Lab",
		country: "Japan",
		role: "Founder",
		quote:
			"Their Wild Luwak is the only one we could find that meets ethical standards. The best partnership we have ever built in Southeast Asia.",
		logo: "https://ui-avatars.com/api/?name=Kyoto+Coffee+Lab&background=586a57&color=fff&size=64",
	},
	{
		name: "Daniel Okafor",
		company: "BrewWorks",
		country: "Nigeria",
		role: "Supply Director",
		quote:
			"Our 5 MT per month volume has been running for 8 months without any logistics disruption. Deana is a partner we can rely on.",
		logo: "https://ui-avatars.com/api/?name=BrewWorks&background=586a57&color=fff&size=64",
	},
];

export const sampleInquiries: Inquiry[] = [
	{
		id: "inq-001",
		guestName: "Marco Lindgren",
		guestEmail: "marco@nordicroasters.se",
		companyName: "Nordic Roasters AB",
		volume: "5 MT",
		message:
			"Looking for long-term supply of Arabika Gayo, medium roast grade. Please share 2026 season availability and FOB prices.",
		productName: "Arabica Aceh Gayo",
		status: "new",
		createdAt: "2026-10-28",
	},
	{
		id: "inq-002",
		guestName: "Aiko Tanaka",
		guestEmail: "aiko@kyotcoffeelab.jp",
		companyName: "Kyoto Coffee Lab",
		volume: "200 kg",
		message:
			"First order of Wild Luwak for retail sampling. Please include full traceability documentation per batch.",
		productName: "Arabica Wild Luwak Gayo",
		status: "closed",
		adminNotes: "Sample shipped, client confirmed quality. Awaiting PO.",
		createdAt: "2026-09-02",
	},
];

export const demoUsers: (User & { password: string })[] = [
	{
		name: "Admin Deana",
		email: "admin@deanacoffee.id",
		role: "admin",
		company: "Deana Coffee",
		whatsapp: WHATSAPP_NUMBER,
		verified: true,
		password: "admin123",
	},
	{
		name: "Marco Lindgren",
		email: "marco@nordicroasters.se",
		role: "buyer",
		company: "Nordic Roasters AB",
		whatsapp: "46701234567",
		verified: true,
		password: "buyer123",
	},
];

// --- NEW DATA for Home page redesign ---

export const harvestCalendar: HarvestEntry[] = [
	{ region: "Java Preanger", mainCrop: "May – Sep", flyCrop: "Nov – Jan" },
	{ region: "Aceh Gayo", mainCrop: "Jun – Oct", flyCrop: "Feb – Apr" },
	{ region: "Wild Luwak Gayo", mainCrop: "Jul – Nov", flyCrop: "Mar – May" },
	{ region: "Robusta Temanggung", mainCrop: "Apr – Sep", flyCrop: "Oct – Jan" },
];

export const qcSteps: QCStep[] = [
	{
		n: "01",
		title: "Controlled Fermentation",
		desc: "Duration monitored for 24–72 hours depending on process. Temperature and pH tracked continuously to ensure consistency and prevent over-fermentation.",
		icon: "🧪",
	},
	{
		n: "02",
		title: "Raised Bed Drying",
		desc: "Cherry or parchment dried on raised African beds under controlled shade. Turned every 30 minutes for even moisture reduction to 10.5–12%.",
		icon: "☀️",
	},
	{
		n: "03",
		title: "In-House Cupping",
		desc: "Every lot is cupped by our Q-Grader before approval. We measure moisture with a calibrated meter and check water activity for stability.",
		icon: "☕",
	},
	{
		n: "04",
		title: "GrainPro Packing",
		desc: "Green beans are packed in GrainPro or Ecotact liners inside jute bags, sealed to protect against moisture, taint, and quality loss during ocean freight.",
		icon: "📦",
	},
];

export const complianceDocs: ComplianceDoc[] = [
	{
		name: "SCA Cupping Report",
		desc: "Official cupping score and flavor wheel from our certified Q-Grader for every approved lot.",
		icon: "📊",
	},
	{
		name: "Phytosanitary Certificate",
		desc: "Issued by Indonesian biosecurity authority confirming the shipment meets import requirements.",
		icon: "🌿",
	},
	{
		name: "Certificate of Origin",
		desc: "COO issued by Indonesian trade authority, required for customs clearance at destination port.",
		icon: "📜",
	},
	{
		name: "ICO Certificate",
		desc: "International Coffee Organization certificate for qualifying shipments under trade agreements.",
		icon: "🏛️",
	},
	{
		name: "GrainPro / Ecotact Liner",
		desc: "Food-grade moisture barrier liner inside every jute bag — the standard for specialty green coffee export.",
		icon: "🛡️",
	},
	{
		name: "Organic Certification",
		desc: "Our partner farms hold organic certification; documentation provided with each certified lot.",
		icon: "🌱",
	},
];
