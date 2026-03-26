const META = {
	creation_year: 2025,
	src: 'https://github.com/nene-hue/svelte-profile'
};

const PERSONAL = {
	name: 'Neo Montshiwa',
	first_name: 'Neo',
	surname: 'Montshiwa',
	role: 'Full-Stack Development Intern', 
	introduction:
		'I’m an aspiring Full-Stack Developer with a growing passion for building meaningful and impactful applications. My experience on the frontend includes working with HTML, CSS, JavaScript, and Tailwind CSS, and I’ve recently begun expanding my skills with Angular. On the backend, I am actively learning Java and Spring Boot to strengthen my full-stack capabilities. I’m a continuous learner who enjoys turning ideas into real-world solutions, and I’m always looking for opportunities to improve through hands-on development. I work well in team environments, value collaboration, and communicate effectively to achieve shared goals. I’m particularly driven by the opportunity to contribute to projects that make a positive difference while growing as a developer.',
	location: 'Johannesburg, South Africa'
};

const SKILLS = {
	specializations: [
		'UI Development',
		'UX Engineering',
		'Full-Stack Development',
		
	],
	programmingLanguages: ['Java','SQL', 'HTML', 'CSS', 'JavaScript', 'TypeScript'],
	technologies: [
		'Tailwind CSS',
		'Springboot',
		'Svelte',
		'Sveltekit',
		'REST APIs',
		'PostgreSQL',
		'Git & GitHub',
		'Angular',
		
	]
};

const CONTACT = {
	email: 'neomontshiwa2@gmail.com',
	github: 'https://github.com/nene-hue',
	linkedin: 'https://www.linkedin.com/in/Neo Montshiwa'
};

const NAVLIST = [
	{ id: 1, url: '/about', label: 'About' },
	{ id: 2, url: '/interests', label: 'Hobbies&Achievements' },
	{ id: 3, url: '/contact', label: 'Contact' },
	
];

const ABOUT = {
	paragraphs: [
		"Hi, I'm Neo, a Full-Stack Development Intern at Shaper in Johannesburg, Gauteng. Focused on building real-world applications using Angular, Java, and Spring Boot. I enjoy solving problems, learning new technologies, and growing through practical experience.",
	],
		experience: [
			{
				id: 1,
				company: 'Shaper (Digital Academy)',
				jobTitle: 'Full-Stack Development Intern',
				startDate: 'October 2025',
				endDate: 'Present',
				location: 'Johannesburg',
				description: 'Shaper in partnership with ABSA focuses on training young people in in-demand digital skills like software development, data, cloud, etc. Their goal is to reduce unemployment by preparing people for real jobs in tech',
				photo: { src: '/photos/Shaper-Full-Logo-Horizontal.webp', alt: 'Shaper Logo' }
			},
		],
	education: [
		{
			id: 1,
			school: 'SheCodes Workshop for Women',
			degree: 'Web Development Qualification',
			graduationDate: '2025',
			photo: { src: '/photos/shecodes.png', alt: 'Otto-von' }
		},
		{
			id: 2,
			school: 'Tshwane North TVET College',
			degree: 'Diploma in Clothing Production',
			graduationDate: '2022',
			photo: { src: '/photos/tnc.png', alt: 'Otto-von' }
		},
		{
			id: 3,
			school: 'TownView High School',
			degree: 'Matric',
			graduationDate: '2018',
			photo: { src: '/photos/high.jpg', alt: 'Otto-von' }
		}
		
	],
	skills :[
		'Java', 'SQL', 'JavaScript', 'HTML', 'CSS', 'TypeScript', 'Svelte', 'PostgreSQL', 'Git', 'Angular', 'Responsive Design', 'Rest API', 'UI/UX'
	]
};

const PROJECTS = [
	{
        id: 1,
        title: 'FlexSure Gadget Insurance Marketplace',
        organization: 'Shaper',
        year: 'Jan 2026 - March 2026',
        description: 'FlexSure is a full-stack digital insurance marketplace connecting clients to insurers via a web platform, managing policies and claims in real-time with secure file storage, reactive state management, and insurer API integrations.',
        photo: { src: '/photos/flexsure.png', alt: 'FlexSure Logo' }
    },
    {
        id: 2,
        title: 'Makwenzeke Task Management App',
        organization: 'Shaper',
        year: 'Oct 2025 - Nov 2025',
        description: 'Synthetic audio detection using deep learning to prevent spoof attacks. Fake Audio Generation using Variational Autoencoder. Fake Audio Detection using CNN (Residual). Scientific evaluation of accuracy.',
        photo: { src: '/photos/LOGO.jpeg', alt: 'Makwenzeke Logo' }
    },
    {
        id: 3,
        title: 'NuAgeBiskop Movie App',
        organization: 'Shaper',
        year: 'Oct 2025 - Jan 2026',
        description: 'This is a movie web app built with HTML, CSS, and TypeScript that connects to a movie API (e.g., The Movie Database API) to fetch real-time movie data. Users can search for movies, explore trending titles, and view detailed information such as ratings, release dates, and summaries. The app demonstrates API integration, dynamic DOM updates, and responsive design, making it a practical example of frontend development with real-world data.',
        photo: { src: '/photos/NuAgeBiskopLOGO.jpeg', alt: 'NuAgeBiskop Logo' }
    },
    {
        id: 4,
        title: 'Weather App',
        organization: 'SheCodes',
        year: 'March 2025',
        description: 'Web app developed using HTML, CSS, and JavaScript. It leverages APIs to fetch real-time time and weather information for cities worldwide. The app features a responsive and user-friendly interface, allowing users to quickly check local time and weather conditions in multiple locations. It demonstrates API integration, DOM manipulation, and asynchronous JavaScript handling.',
        photo: { src: '/photos/weather.jpeg', alt: 'Logo' }
    },
];

const INTERESTS = {
	medium_posts : [
		{
			id: 1,
			title: 'Silver Medal – National Computer Olympiad (High School, 2018).',
			url: 'https://medium.com/@kafi350/building-a-dynamic-personal-portfolio-with-svelte-a-step-by-step-guide-a37f859b9475',
		
		},

	],
	hobbies: [
		'Volleyball', 'Reading', 'Crocheting', 'Cooking', 'Baking'
	]
};


const DATA = {
	META,
	PERSONAL,
	SKILLS,
	CONTACT,
	NAVLIST,
	ABOUT,
	PROJECTS,
	INTERESTS
};

export default DATA;
