// Comprehensive skills database with role mappings
export const skillsDatabase = {
    // Technical Skills
    technical: [
        'HTML', 'CSS', 'JavaScript', 'React', 'Vue', 'Angular', 'Node.js', 'Express',
        'Python', 'Java', 'C++', 'C#', 'PHP', 'Ruby', 'Go', 'Rust',
        'SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase',
        'Git', 'Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP',
        'REST API', 'GraphQL', 'WebSockets', 'Microservices',
        'TypeScript', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'Material-UI',
        'Redux', 'Zustand', 'React Query', 'Webpack', 'Vite',
        'Jest', 'Cypress', 'Testing Library', 'Selenium',
        'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch',
        'Data Analysis', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn',
        'Django', 'Flask', 'FastAPI', 'Spring Boot', '.NET',
        'Android', 'iOS', 'React Native', 'Flutter', 'Swift', 'Kotlin',
        'Blockchain', 'Solidity', 'Web3', 'Smart Contracts',
        'DevOps', 'CI/CD', 'Jenkins', 'GitHub Actions', 'Linux'
    ],

    // Soft Skills
    soft: [
        'Communication', 'Leadership', 'Teamwork', 'Problem Solving',
        'Critical Thinking', 'Time Management', 'Adaptability', 'Creativity',
        'Emotional Intelligence', 'Conflict Resolution', 'Presentation Skills',
        'Public Speaking', 'Active Listening', 'Collaboration', 'Negotiation'
    ],

    // Business Skills
    business: [
        'Project Management', 'Agile', 'Scrum', 'Product Management',
        'Business Analysis', 'Market Research', 'Strategic Planning',
        'Financial Analysis', 'Budgeting', 'Sales', 'Marketing',
        'SEO', 'Content Marketing', 'Social Media Marketing', 'Email Marketing',
        'Customer Service', 'CRM', 'Data-Driven Decision Making'
    ],

    // Design Skills
    design: [
        'UI/UX Design', 'Figma', 'Adobe XD', 'Sketch', 'Photoshop',
        'Illustrator', 'InDesign', 'Wireframing', 'Prototyping',
        'User Research', 'Design Systems', 'Responsive Design',
        'Typography', 'Color Theory', 'Animation', 'Video Editing'
    ]
};

// Role-based skill requirements
export const roleSkills = {
    'Frontend Developer': {
        required: ['HTML', 'CSS', 'JavaScript', 'React', 'Git', 'Responsive Design'],
        recommended: ['TypeScript', 'Next.js', 'Tailwind CSS', 'Redux', 'Testing Library', 'Figma'],
        optional: ['Vue', 'Angular', 'Webpack', 'GraphQL']
    },
    'Backend Developer': {
        required: ['Node.js', 'Express', 'SQL', 'REST API', 'Git'],
        recommended: ['MongoDB', 'PostgreSQL', 'Docker', 'Microservices', 'AWS'],
        optional: ['GraphQL', 'Redis', 'Kubernetes', 'TypeScript']
    },
    'Full Stack Developer': {
        required: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'SQL', 'REST API', 'Git'],
        recommended: ['TypeScript', 'MongoDB', 'Docker', 'AWS', 'Redux', 'Express'],
        optional: ['Next.js', 'GraphQL', 'Kubernetes', 'CI/CD']
    },
    'Data Scientist': {
        required: ['Python', 'Pandas', 'NumPy', 'SQL', 'Data Analysis', 'Machine Learning'],
        recommended: ['Scikit-learn', 'TensorFlow', 'Matplotlib', 'Statistics', 'Data Visualization'],
        optional: ['Deep Learning', 'PyTorch', 'Big Data', 'R', 'Spark']
    },
    'Mobile Developer': {
        required: ['React Native', 'JavaScript', 'Git', 'REST API'],
        recommended: ['TypeScript', 'Redux', 'Firebase', 'iOS', 'Android'],
        optional: ['Flutter', 'Swift', 'Kotlin', 'Mobile UI/UX']
    },
    'DevOps Engineer': {
        required: ['Linux', 'Docker', 'Git', 'CI/CD', 'AWS'],
        recommended: ['Kubernetes', 'Jenkins', 'GitHub Actions', 'Terraform', 'Monitoring'],
        optional: ['Azure', 'GCP', 'Ansible', 'Python', 'Bash']
    },
    'UI/UX Designer': {
        required: ['Figma', 'UI/UX Design', 'Wireframing', 'Prototyping', 'User Research'],
        recommended: ['Adobe XD', 'Design Systems', 'Responsive Design', 'Typography', 'Accessibility'],
        optional: ['Photoshop', 'Illustrator', 'Animation', 'HTML/CSS']
    },
    'AI/ML Engineer': {
        required: ['Python', 'Machine Learning', 'TensorFlow', 'Deep Learning', 'Data Analysis'],
        recommended: ['PyTorch', 'Scikit-learn', 'NumPy', 'Pandas', 'Statistics'],
        optional: ['NLP', 'Computer Vision', 'Reinforcement Learning', 'Model Deployment']
    },
    'Product Manager': {
        required: ['Product Management', 'Agile', 'User Research', 'Data Analysis', 'Communication'],
        recommended: ['Strategic Planning', 'Market Research', 'Project Management', 'Leadership'],
        optional: ['SQL', 'Figma', 'A/B Testing', 'Analytics Tools']
    },
    'Digital Marketer': {
        required: ['SEO', 'Content Marketing', 'Social Media Marketing', 'Analytics'],
        recommended: ['Email Marketing', 'Copywriting', 'Marketing Strategy', 'Data Analysis'],
        optional: ['Photoshop', 'Video Editing', 'WordPress', 'Marketing Automation']
    }
};

// Learning resources for skills
export const learningResources = {
    'HTML': [
        { title: 'HTML Course - FreeCodeCamp', url: 'https://www.freecodecamp.org', type: 'free' },
        { title: 'HTML & CSS - Codecademy', url: 'https://www.codecademy.com', type: 'free' }
    ],
    'CSS': [
        { title: 'CSS Complete Course', url: 'https://www.youtube.com/watch?v=1Rs2ND1ryYc', type: 'free' },
        { title: 'CSS Grid & Flexbox', url: 'https://cssgrid.io', type: 'free' }
    ],
    'JavaScript': [
        { title: 'JavaScript - The Complete Guide', url: 'https://www.udemy.com', type: 'paid' },
        { title: 'JavaScript.info', url: 'https://javascript.info', type: 'free' }
    ],
    'React': [
        { title: 'React - The Complete Guide', url: 'https://www.udemy.com', type: 'paid' },
        { title: 'React Official Docs', url: 'https://react.dev', type: 'free' }
    ],
    'Node.js': [
        { title: 'Node.js Complete Course', url: 'https://www.youtube.com/watch?v=Oe421EPjeBE', type: 'free' },
        { title: 'Node.js - Udemy', url: 'https://www.udemy.com', type: 'paid' }
    ],
    'Python': [
        { title: 'Python for Everybody', url: 'https://www.coursera.org', type: 'free' },
        { title: 'Complete Python Bootcamp', url: 'https://www.udemy.com', type: 'paid' }
    ],
    'Data Analysis': [
        { title: 'Data Analysis with Python', url: 'https://www.freecodecamp.org', type: 'free' },
        { title: 'Python for Data Science', url: 'https://www.coursera.org', type: 'paid' }
    ],
    'Machine Learning': [
        { title: 'Machine Learning by Andrew Ng', url: 'https://www.coursera.org', type: 'free' },
        { title: 'ML Course - Google', url: 'https://developers.google.com/machine-learning', type: 'free' }
    ]
};
