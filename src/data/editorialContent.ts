export const designAsset = (name: string) => `/assets/casa/november/${name}`;
export const servicePhotos = {
	design: 'design-interieur',
	architecture: 'architecture',
	bespoke: 'sur-mesure',
	decoration: 'decoration-materials',
} as const;
export const serviceSummaries = {
	design: 'Création d’espaces élégants et modernes adaptés à votre style de vie.',
	architecture: 'Conception de projets architecturaux uniques et personnalisés.',
	bespoke: 'Optimisation et transformation de vos espaces.',
	decoration: 'Accompagnement dans le choix des matériaux, couleurs et styles.',
};
export const projects = Array.from({ length: 6 }, (_, index) => ({
	slug: `realisation-${String(index + 1).padStart(2, '0')}`,
	number: String(index + 1).padStart(2, '0'),
	title: index < 2 ? `Luxury kitchen 3D Render 0${index + 1}` : '',
	location: index < 2 ? 'Tanger, Maroc' : '',
	style:
		index === 0
			? 'Clean lines, warm tones, and premium materials'
			: index === 1
				? 'Minimal composition, contemporary chic and timeless design'
				: '',
	photo: index < 2 ? `project-0${index + 1}` : '',
	heroPhoto: index === 1 ? 'project-02-hero' : index === 0 ? 'project-01' : '',
	gallery:
		index === 0
			? ['project-01-detail-01', 'project-01-detail-02']
			: index === 1
				? ['project-02', 'project-02-detail-02']
				: [],
}));
export type PortfolioProject = (typeof projects)[number];
export const portfolioIntro =
	'L’harmonie des éléments de décoration intérieure crée un ensemble cohérent. L’appartement, décoré dans un style moderne, offre une impression de lumière, d’espace et d’harmonie. Notre équipe est composée de véritables professionnels forts d’une vaste expérience.';
export const faqGroups = [
	{
		id: 'questions-frequentes',
		title: 'Questions fréquentes',
		intro:
			'Retrouvez les réponses aux principales questions concernant nos services, nos délais, nos zones d’intervention et nos garanties.',
		questions: [
			{
				question: 'Quels sont les délais pour réaliser un projet ?',
				answer:
					'Ils varient selon les produits, les configurations et le périmètre du projet. Notre équipe vous communique les éléments disponibles au moment de l’étude ou de la demande.',
			},
			{ question: 'Quelles zones desservez-vous ?', answer: '' },
			{ question: 'Comment se déroule le processus de commande ?', answer: '' },
		],
	},
	{
		id: 'questions-services',
		title: 'Vos questions sur nos services',
		intro:
			'Nous vous accompagnons à chaque étape afin de garantir une expérience claire, professionnelle et adaptée à votre projet.',
		questions: [
			{ question: 'Les produits et services sont-ils garantis ?', answer: '' },
			{ question: 'Puis-je visiter le showroom avant de commencer ?', answer: '' },
			{ question: 'Comment prendre rendez-vous avec Casa Di Lusso ?', answer: '' },
		],
	},
];

export const informationTitles = {
	'a-propos': 'À propos',
	services: 'Nos services',
	portfolio: 'Nos projets',
	contact: 'Contactez-nous',
	faq: 'FAQ–Questions fréquentes',
	catalogues: 'Catalogues',
	'mentions-legales': 'Mentions légales',
	cgv: 'Conditions générales de vente',
	confidentialite: 'Politique de confidentialité',
	cookies: 'Cookies & préférences',
} as const;
export type InformationPage = keyof typeof informationTitles;

// Visible image layer geometry from the retrieved 1440px frames:
// slot width, slot height, image width, image height, left, top.
export const figmaImageCrops: Record<string, readonly [number, number, number, number, number, number]> = {
	'design-interieur-wide': [1280.188, 561.594, 1313, 875, -15.91, -264.89],
	'architecture-wide': [1280.188, 561.594, 1282, 855, -0.91, -146.89],
	'sur-mesure-wide': [1280.188, 561.594, 1300, 749, -10.91, -138.89],
	'decoration-consultation-wide': [1280.188, 561.594, 1282, 1282, -0.91, -456.89],
	'showroom-wide-wide': [1280.188, 561.594, 1435, 957, -92.91, -213.34],
	// Browser exports include the clipping mask already.
	'project-02-hero-wide': [1280, 562, 1280, 562, 0, 0],
	'project-02-gallery': [618.094, 480, 638, 480, -17, 0],
	'project-02-detail-02': [619, 480, 619, 480, 0, 0],
	'project-01-wide': [1280.188, 561.594, 1283, 854, -1.91, -118.89],
	'showroom-about': [589.688, 480, 913, 577, -162.91, -78.39],
	'brand-wall': [589.703, 480, 653, 482, -31.39, -1.39],
	'catalogue-cover': [589.688, 480, 591, 843, -0.91, -182.02],
	'showroom-facade': [400.078, 220, 490, 326, -45.02, -54.19],
	'design-interieur': [618.094, 441.484, 679, 453, -20.91, -9.34],
	architecture: [618.094, 441.484, 665, 444, -27, -0.66],
	'sur-mesure': [618.094, 441.484, 775, 446, -0.91, -4.22],
	'decoration-materials': [618.094, 441.484, 701, 467, -84, -13.44],
	'decoration-materials-split': [589.703, 480, 719, 482, -85.39, -0.48],
	'bespoke-interior': [589.688, 480, 718, 487, -126.91, -3.2],
	'design-project-01': [618.094, 441.484, 722, 472, -103.06, -1.44],
	'project-01': [618.094, 441.484, 678, 451, -9.91, -5.34],
	'project-02': [618.094, 441.484, 636, 478, -17, -14.34],
	'project-01-detail-01': [618.094, 480, 737, 486, -91.91, -4.66],
	'project-01-detail-02': [618.094, 480, 720, 482, -76, -0.66],
};
