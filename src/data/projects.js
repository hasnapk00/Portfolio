export const projects = [
  {
    id: 1,
    title: 'Billing Management System',
    subtitle: 'Full Stack Sales & Purchase Billing',
    description:
      'A billing management application supporting sales and purchase transactions, multi-item invoice creation with automatic invoice number generation, and return management integrated with Django backend APIs.',
    features: [
      'Sales and purchase transaction workflows',
      'Multi-item invoice creation with automatic invoice number generation',
      'Return management with return forms and return history',
      'React frontend integrated with Django backend APIs',
    ],
    tech: ['React.js', 'Python', 'Django', 'JavaScript'],
    color: '#00d4aa',
    emoji: '🧾',
  },
  {
    id: 2,
    title: 'Weather Dashboard',
    subtitle: 'Django REST API & React Frontend',
    description:
      'A weather dashboard powered by a Django REST Framework API to fetch and serve weather information, connected to a React frontend via Axios and backed by PostgreSQL for database management.',
    features: [
      'Django REST Framework API for weather data',
      'React frontend connected via Axios',
      'PostgreSQL database management',
      'Structured RESTful API endpoints & JSON responses',
    ],
    tech: ['React.js', 'Django REST Framework', 'PostgreSQL', 'Axios'],
    color: '#00a2ff',
    emoji: '🌤️',
  },
  {
    id: 3,
    title: 'Chef Kitchen',
    subtitle: 'Food Ordering Application',
    description:
      'A responsive, user-friendly food-ordering web application built with React.js and Tailwind CSS, featuring reusable components for food items, categories, product listings, offers, and wishlists.',
    features: [
      'Responsive food-ordering interface',
      'Reusable components for food items, categories & offers',
      'Product listing and wishlist interfaces',
      'Clean, user-friendly design with Tailwind CSS',
    ],
    tech: ['React.js', 'Tailwind CSS', 'JavaScript'],
    color: '#ff6b35',
    emoji: '👨‍🍳',
  },
  {
    id: 4,
    title: 'School Management System',
    subtitle: 'Events & Student Management UI',
    description:
      'An events and student management interface built with React.js, featuring reusable components for managing student-related information organized for maintainability and code reusability.',
    features: [
      'Events management interface in React.js',
      'Reusable components for student-related information',
      'Organized frontend architecture for maintainability',
      'Focus on clean code reusability',
    ],
    tech: ['React.js', 'JavaScript'],
    color: '#6c63ff',
    emoji: '🎓',
  },
];

export const skills = {
  'Programming Languages': [
    { name: 'Python', level: 85 },
    { name: 'JavaScript (ES6+)', level: 90 },
    { name: 'SQL', level: 82 },
    { name: 'HTML5', level: 95 },
    { name: 'CSS3', level: 92 },
  ],
  'Backend & Databases': [
    { name: 'Django', level: 85 },
    { name: 'Django REST Framework', level: 85 },
    { name: 'PostgreSQL', level: 80 },
    { name: 'MySQL', level: 80 },
  ],
  'Frontend & Dev Tools': [
    { name: 'React.js', level: 92 },
    { name: 'Tailwind CSS', level: 90 },
    { name: 'Axios', level: 85 },
    { name: 'Git & GitHub', level: 88 },
  ],
};

export const resumeData = {
  education: {
    degree: 'Bachelor of Computer Applications (BCA)',
    university: 'University of Calicut, Kerala',
    status: 'June 2022 – April 2025',
  },
  highlights: [
    '1+ year experience as a Junior Developer',
    'Full-stack web apps with React.js, Python & Django',
    'RESTful API development & React integration via Axios',
    'Relational database design with PostgreSQL & MySQL',
    '4+ full-stack and frontend projects delivered',
    'Version control & team collaboration with Git & GitHub',
  ],
  experience: [
    {
      title: 'Junior Developer',
      company: 'Scanntek IT Solutions',
      location: 'KINFRA, Kakkanchery',
      duration: 'June 2025 – Present',
      points: [
        'Develop and maintain backend functionality using Python, Django, and Django REST Framework.',
        'Build responsive frontend interfaces using React.js and Tailwind CSS.',
        'Integrate frontend components with backend APIs for seamless data communication.',
        'Contribute to the development of a billing system using React.js and Django.',
        'Work with relational databases to manage and retrieve application data.',
        'Use Git and GitHub for version control, code management, and team collaboration.',
      ],
    },
  ],
};
