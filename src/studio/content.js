const partners = [
	['Effe', 'Bien-être'],
	['Jacuzzi', 'Bains & bien-être'],
	['Bomma', 'Luminaires'],
	['Delta Light', 'Éclairage architectural'],
	['Arredo3', 'Cuisines'],
	['Albed', 'Portes & séparations'],
	['Poliform', 'Mobilier & systèmes'],
	['Bonaldo', 'Mobilier'],
	['Giessegi', 'Rangements'],
	['Flaminia', 'Salle de bains'],
	['Steinberg', 'Robinetterie'],
	['Ragno', 'Revêtements'],
	['Iris Ceramica Group', 'Surfaces'],
];
const services = [
	{
		slug: 'design-interieur',
		name: 'Design intérieur de luxe',
		short: 'Des espaces pensés autour de votre manière de vivre.',
		image: 'showroom-wide.jpg',
		title: 'L’espace, dans toute sa cohérence.',
		body: 'Notre bureau de design intérieur associe proportions, usages et matières pour concevoir des espaces qui vous ressemblent. Chaque choix participe à une vision d’ensemble, du premier échange aux détails d’aménagement.',
		items: [
			['Comprendre votre quotidien', 'Vos besoins, vos envies et les usages de chaque espace orientent la conception.'],
			['Dessiner une vision', 'Implantations, volumes, lumière et matières sont envisagés ensemble.'],
			['Composer les détails', 'Mobilier, éclairage et finitions prolongent la même intention.'],
		],
	},
	{
		slug: 'architecture-conception',
		name: 'Architecture & conception',
		short: 'Une réflexion sur les volumes, la circulation et la lumière.',
		image: 'cuisine-8.webp',
		title: 'Donner une structure à vos idées.',
		body: 'Nous étudions la composition des espaces et leurs relations pour construire un projet cohérent. La conception relie les volumes, la circulation et les usages, en tenant compte du contexte de votre projet.',
		items: [
			['Étudier les espaces', 'Analyser les volumes existants et les possibilités d’aménagement.'],
			['Définir les parcours', 'Organiser les fonctions et la circulation dans une logique d’ensemble.'],
			['Affiner le projet', 'Préciser les intentions et les choix avec vous, selon le périmètre convenu.'],
		],
	},
	{
		slug: 'amenagement-sur-mesure',
		name: 'Aménagement sur mesure',
		short: 'Des solutions adaptées aux dimensions et aux usages.',
		image: 'drive2.jpg',
		title: 'La justesse de chaque détail.',
		body: 'L’aménagement sur mesure répond aux particularités de votre espace. Nous travaillons les implantations, les rangements et les compositions pour concilier fonctionnalité, confort et équilibre visuel.',
		items: [
			['Observer les besoins', 'Identifier les usages et les contraintes de chaque pièce.'],
			['Adapter les solutions', 'Choisir les dimensions, compositions et configurations appropriées.'],
			['Harmoniser l’ensemble', 'Relier les solutions d’aménagement aux matières et au mobilier sélectionnés.'],
		],
	},
	{
		slug: 'conseil-decoration',
		name: 'Conseil en décoration',
		short: 'Un regard pour harmoniser matières, couleurs et mobilier.',
		image: 'table-02.webp',
		title: 'Composer une atmosphère.',
		body: 'Nous vous accompagnons dans le choix des matières, des couleurs, de l’éclairage et du mobilier. Le conseil en décoration apporte une direction claire, en accord avec votre espace et vos envies.',
		items: [
			['Définir une ambiance', 'Construire une intention à partir de vos goûts et de votre espace.'],
			['Choisir les matières', 'Mettre en relation les textures, les teintes et les finitions.'],
			['Équilibrer la composition', 'Préciser la place du mobilier, des luminaires et des détails décoratifs.'],
		],
	},
];
const projects = [
	{
		id: '01',
		title: 'La chambre et son dressing',
		type: 'Chambres',
		image: 'drive4.jpg',
		second: 'drive3.jpg',
		extras: ['drive6.jpg', 'drive0.jpg'],
		description:
			'Une tête de lit basse laisse passer la lumière à travers la verrière. Sur l’autre face, un meuble de rangement dessine la transition entre le lit et le dressing.',
	},
	{
		id: '02',
		title: 'La cuisine à îlot',
		type: 'Cuisines',
		image: 'cuisine-5.webp',
		second: 'cuisine-6.webp',
		extras: ['cuisine-8.webp', 'cuisine-10.webp', 'cuisine-12.webp', 'cuisine-nuit.webp'],
		description:
			'Sous les globes de verre, le plan de travail se prolonge en comptoir. Les façades mates et le bois rainuré dessinent un fond calme. À la tombée du jour, la lumière sous les meubles souligne le relief de la crédence.',
	},
	{
		id: '03',
		title: 'Le séjour en lumière',
		type: 'Espaces de vie',
		image: 'living.jpg',
		second: 'living.jpg',
		description:
			'Les rideaux filtrent la lumière latérale. Face au canapé, deux tables basses de hauteurs différentes ménagent un passage vers la salle à manger.',
	},
	{
		id: '04',
		title: 'Le salon du showroom',
		type: 'Showroom',
		image: 'show-89.jpg',
		second: 'show-32.jpg',
		extras: ['show-88.jpg', 'show-92.jpg', 'show-45.jpg', 'show-31.jpg'],
		description:
			'À Tanger, la double hauteur réunit le salon et la salle à manger. Au-dessus de la table ronde, les suspensions en verre ramènent la lumière à hauteur du regard. Plus loin, un cadre en pierre marque le passage vers la chambre.',
	},
	{
		id: '05',
		title: 'Les rangements sur mesure',
		type: 'Chambres',
		image: 'drive2.jpg',
		second: 'drive3.jpg',
		description:
			'Les portes vitrées laissent entrevoir les vêtements. La ligne du bureau se prolonge vers les rangements et relie les parties ouvertes et fermées.',
	},
	{
		id: '06',
		title: 'Le coin lecture',
		type: 'Chambres',
		image: 'drive1.jpg',
		second: 'drive5.jpg',
		description:
			'Deux fauteuils prennent place à côté du lit. Le textile du lit et le tapis adoucissent le contraste entre la pierre et les assises.',
	},
];
const posts = [
	{
		slug: 'cuisines-italiennes-arredo3',
		title: 'Arredo3. La cuisine comme espace de vie.',
		category: 'Cuisines',
		image: 'journal-arredo3.jpg',
		brandIndex: 4,
		body: [
			'La cuisine occupe une place centrale dans la vie de la maison. Avec Arredo3, Casa Di Lusso vous accompagne dans la découverte de configurations, de matières et de finitions adaptées à votre projet.',
			'Notre équipe vous aide à préciser votre sélection et à relier les choix de produits à l’aménagement de votre espace. Les modèles, les options et les conditions de commande sont confirmés avec vous lors de l’étude.',
		],
		note: 'Visuel officiel · Arredo3.',
	},
	{
		slug: 'active-surfaces',
		title: 'Surfaces. La matière donne le ton.',
		category: 'Matières',
		image: 'journal-ragno.jpg',
		brandIndex: 11,
		body: [
			'Les surfaces accompagnent l’architecture d’un intérieur. Leur teinte, leur texture et leur mise en œuvre participent à la lecture des volumes et à l’atmosphère d’ensemble.',
			'Casa Di Lusso distribue les marques Ragno et Iris Ceramica Group au Maroc. Notre équipe vous présente les collections disponibles et vous accompagne dans les choix adaptés à votre usage. Les propriétés techniques sont à vérifier sur la documentation officielle de chaque référence.',
		],
		note: 'Visuel officiel · Ragno.',
	},
	{
		slug: 'delta-light-eclairage-architectural',
		title: 'Delta Light. Dessiner avec la lumière.',
		category: 'Éclairage',
		image: 'journal-delta.jpg',
		brandIndex: 3,
		body: [
			'La lumière précise un volume, accompagne une circulation et révèle une matière. Elle s’envisage dès la conception pour participer pleinement à l’expérience d’un espace.',
			'Delta Light fait partie des 13 marques partenaires de Casa Di Lusso. Découvrez les possibilités d’éclairage architectural avec notre équipe, puis confirmez les références et leurs caractéristiques au cours de votre sélection.',
		],
		note: 'Visuel officiel · Delta Light.',
	},
];
const nav = [
	['/a-propos', 'La maison'],
	['/marques', 'Marques et produits'],
	['/services', 'Services'],
	['/portfolio', 'Projets'],
	['/showroom', 'Showroom'],
	['/carrieres', 'Carrières'],
	['/contact', 'Contact'],
];
const legalNames = {
	'/mentions-legales': 'Mentions légales',
	'/cgv': 'Conditions générales de vente',
	'/confidentialite': 'Confidentialité',
	'/cookies': 'Cookies',
};
const routes = [
	['/', 'Accueil'],
	['/a-propos', 'À propos'],
	['/services', 'Nos services'],
	...services.map((s) => ['/services/' + s.slug, s.name]),
	['/portfolio', 'Portfolio'],
	...projects.map((p) => ['/portfolio/' + p.id, p.title]),
	['/blog', 'Journal'],
	...posts.map((p) => ['/blog/' + p.slug, p.title]),
	['/faq', 'Questions fréquentes'],
	['/catalogues', 'Catalogues'],
	['/contact', 'Contact'],
	['/carrieres', 'Carrières'],
	['/politique', 'Politique de l’entreprise'],
	['/sav', 'Service après-vente'],
	...Object.entries(legalNames),
	['/404', 'Page introuvable'],
	['/marques', 'Marques partenaires'],
	['/showroom', 'Showroom'],
	...partners.map(([n]) => [brandPath(n), n]),
];

const houses = [
	{
		name: 'Effe',
		key: 'effe',
		site: 'https://www.effe.it/',
		logo: 'logo-effe.png',
		art: 'collection-effe.jpg',
		alt: 'Espace de détente autour du bassin',
	},
	{
		name: 'Jacuzzi',
		key: 'jacuzzi',
		site: 'https://www.jacuzzi.com/en-it/',
		logo: 'logo-jacuzzi.png',
		art: 'collection-jacuzzi.jpg',
		alt: 'Spa sur une terrasse en bois',
	},
	{
		name: 'Bomma',
		key: 'bomma',
		site: 'https://www.bomma.cz/',
		logo: 'logo-bomma.png',
		art: 'collection-bomma.jpg',
		alt: 'Suspension en cristal au-dessus d’un salon',
	},
	{
		name: 'Delta Light',
		key: 'delta',
		site: 'https://deltalight.com/en',
		logo: 'logo-delta.png',
		art: 'collection-delta.jpg',
		alt: 'Projecteur architectural',
	},
	{
		name: 'Arredo3',
		key: 'arredo3',
		site: 'https://www.arredo3.com/',
		logo: 'logo-arredo3.png',
		art: 'collection-arredo3.jpg',
		alt: 'Cuisine avec îlot central',
	},
	{
		name: 'Albed',
		key: 'albed',
		site: 'https://www.albed.it/en/',
		logo: 'logo-albed.png',
		art: 'collection-albed.jpg',
		alt: 'Détail de porte',
	},
	{
		name: 'Poliform',
		key: 'poliform',
		site: 'https://www.poliform.it/en/',
		logo: 'logo-poliform.png',
		art: 'collection-poliform.jpg',
		alt: 'Canapés dans un séjour ouvert',
	},
	{
		name: 'Bonaldo',
		key: 'bonaldo',
		site: 'https://www.bonaldo.com/en',
		logo: 'logo-bonaldo.png',
		art: 'collection-bonaldo.jpg',
		alt: 'Salon aux tonalités claires',
	},
	{
		name: 'Giessegi',
		key: 'giessegi',
		site: 'https://www.giessegi.it/en/',
		logo: 'logo-giessegi.png',
		art: 'collection-giessegi.jpg',
		alt: 'Dressing et penderies',
	},
	{
		name: 'Flaminia',
		key: 'flaminia',
		site: 'https://www.ceramicaflaminia.it/en/',
		logo: 'logo-flaminia.png',
		art: 'collection-flaminia.jpg',
		alt: 'Céramique de salle de bains',
	},
	{
		name: 'Steinberg',
		key: 'steinberg',
		site: 'https://www.steinberg-armaturen.de/en/',
		logo: 'logo-steinberg.png',
		art: 'collection-steinberg.jpg',
		alt: 'Robinetterie et pierre sombre',
	},
	{
		name: 'Ragno',
		key: 'ragno',
		site: 'https://www.ragno.it/',
		logo: 'logo-ragno.png',
		art: 'collection-ragno.jpg',
		alt: 'Séjour aux tons de pierre',
	},
	{
		name: 'Iris Ceramica Group',
		key: 'iris',
		site: 'https://www.irisceramicagroup.com/',
		logo: 'logo-iris.png',
		art: 'collection-iris.jpg',
		alt: 'Surface céramique veinée',
	},
];

const finishes = [
	{
		tab: ['Design', 'intérieur'],
		image: 'calacatta-viola.jpg',
		credit: 'Iris Ceramica Group · Calacatta Viola',
		tone: '#faf8f1',
		title: 'Le mobilier italien',
		text: 'Une table Poliform, des chaises Bonaldo. Nous étudions leur hauteur, leur ligne et la place qu’elles laissent autour de vous.',
		detail: 'La lumière',
		note: 'Au-dessus du plateau, la hauteur de la suspension se décide aussi en position assise, pour que les regards se croisent.',
	},
	{
		tab: ['Architecture', '& conception'],
		image: 'rapolano.jpg',
		credit: 'Ragno · Realstone Rapolano',
		tone: '#f5f1e9',
		title: 'Les volumes',
		text: 'Une porte toute hauteur peut disparaître dans la paroi. Avec le bureau de design, vous choisissez ce qui reste visible depuis l’entrée.',
		detail: 'Les passages',
		note: 'Sur le plan, nous suivons votre parcours de la cuisine au salon pour ajuster les ouvertures et la place du mobilier.',
	},
	{
		tab: ['Aménagement', 'sur mesure'],
		image: 'fior-di-viola.jpg',
		credit: 'Iris Ceramica Group · Fior di Viola',
		tone: '#f7f5f0',
		title: 'La cuisine',
		text: 'Avec les cuisines Arredo3, la profondeur des meubles et la longueur du plan de travail s’adaptent à vos gestes.',
		detail: 'Les rangements',
		note: 'Un dressing Giessegi peut associer penderies, tablettes et tiroirs. Nous composons chaque partie à partir de ce que vous rangez.',
	},
	{
		tab: ['Conseil', 'en décoration'],
		image: 'amuri-cotto.jpg',
		credit: 'Ragno · Amuri Cotto',
		tone: '#f4ece1',
		title: 'Les matières',
		text: 'Le grain d’une céramique couleur terre cuite se lit autrement à côté d’un bois sombre ou d’un tissu écru.',
		detail: 'Les accords',
		note: 'Au showroom, rapprochez les échantillons et regardez-les sous plusieurs éclairages avant de choisir vos finitions.',
	},
];

const testimonials = [
	[
		'Sanae Jamil, Casablanca',
		'Leur souci du détail et leur créativité ont dépassé mes attentes.',
		'Merci d’avoir embelli ma maison !',
	],
	[
		'Ahmed Said, Tanger',
		'De la première consultation à la présentation finale, votre équipe a fait preuve de professionnalisme',
		'et d’un sens aigu du design.',
	],
	[
		'Salma · pseudonyme',
		'Quel que soit le design que vous recherchez, vous trouverez assurément',
		'votre bonheur ici.',
	],
	['Yassine · pseudonyme', 'Superbe', 'collection.'],
];

const universes = [
	[
		'Hammams et saunas',
		'Étudions ensemble la place disponible, les finitions et les conditions d’installation de votre espace bien-être.',
	],
	[
		'Baignoires et spas',
		'Indiquez-nous les dimensions de votre espace et son usage pour étudier les configurations possibles.',
	],
	[
		'Luminaires en verre',
		'La hauteur sous plafond, le nombre de suspensions et la couleur du verre guident le choix du luminaire.',
	],
	[
		'Éclairage architectural',
		'Précisez les zones à éclairer et les ambiances recherchées pour préparer une sélection de luminaires.',
	],
	[
		'Cuisines et rangements',
		'À partir de votre plan, nous étudions les implantations, les façades et les finitions de votre cuisine.',
	],
	[
		'Portes et séparations',
		'Du passage ouvert à la cloison vitrée, nous vous aidons à préciser les dimensions et le degré de transparence souhaité.',
	],
	[
		'Mobilier et systèmes de rangement',
		'Partagez votre plan pour étudier le mobilier, la composition des rangements et les finitions de chaque pièce.',
	],
	[
		'Tables, assises et mobilier',
		'Les dimensions de la pièce et les usages du quotidien permettent de choisir les proportions, les matières et les teintes.',
	],
	[
		'Armoires et dressings',
		'Le nombre de modules, les ouvertures et les accessoires intérieurs se choisissent en fonction de vos habitudes.',
	],
	[
		'Céramique sanitaire',
		'Explorez les formes, les coloris et les dimensions de vasques et de sanitaires adaptés à votre salle de bains.',
	],
	[
		'Robinetterie et douche',
		'Choisissons le type de pose, le dessin et la finition en tenant compte de vos équipements.',
	],
	[
		'Carrelages et revêtements',
		'Indiquez la surface à couvrir et la pièce concernée pour comparer les formats, les textures et les couleurs.',
	],
	[
		'Surfaces et grands formats',
		'Précisez les dimensions et le support pour étudier les décors et les formats adaptés à votre espace.',
	],
];
export function brandPath(name) {
	return '/marques/' + name.toLowerCase().replaceAll(' ', '-');
}

const slides = [
	['salon-02.webp', 'Fauteuils du salon dans la lumière du soir', '57%'],
	['living-06.webp', 'Tables basses en marbre veiné et en bois dans le salon', '50%'],
	['show-89.jpg', 'Le salon en double hauteur du showroom de Tanger', '54%'],
	['cuisine-00.webp', 'Cuisine de nuit, îlot en pierre et suspension en verre', '66%'],
];

const languages = { fr: 'Français', ar: 'العربية', en: 'English', it: 'Italiano', de: 'Deutsch', es: 'Español' };

export {
	partners,
	services,
	projects,
	posts,
	nav,
	legalNames,
	routes,
	houses,
	finishes,
	testimonials,
	universes,
	slides,
	languages,
};
