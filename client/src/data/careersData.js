// Comprehensive career data with salaries, requirements, and growth info
export const careersData = {
    'Frontend Developer': {
        description: 'Build user-facing features and interfaces for websites and web applications',
        salary: {
            india: { min: 300000, max: 1200000, currency: '₹' },
            global: { min: 50000, max: 120000, currency: '$' }
        },
        difficulty: 'Medium',
        growth: 'High',
        workLifeBalance: 'Good',
        demand: 'Very High',
        education: 'Bachelor in CS/IT or Self-Taught',
        keySkills: ['HTML', 'CSS', 'JavaScript', 'React', 'Responsive Design'],
        industries: ['Tech', 'E-commerce', 'Media', 'Fintech', 'Startups'],
        careerPath: ['Junior Frontend → Mid-Level → Senior → Lead → Engineering Manager'],
        pros: ['Creative work', 'High demand', 'Remote opportunities', 'Good salary'],
        cons: ['Rapid technology changes', 'Can be repetitive', 'Browser compatibility issues']
    },
    'Backend Developer': {
        description: 'Build server-side logic, databases, and APIs that power applications',
        salary: {
            india: { min: 400000, max: 1500000, currency: '₹' },
            global: { min: 60000, max: 140000, currency: '$' }
        },
        difficulty: 'Medium-High',
        growth: 'Very High',
        workLifeBalance: 'Good',
        demand: 'Very High',
        education: 'Bachelor in CS/IT',
        keySkills: ['Node.js', 'Python', 'Java', 'SQL', 'REST API', 'Microservices'],
        industries: ['Tech', 'Fintech', 'E-commerce', 'Cloud Services', 'Enterprise'],
        careerPath: ['Junior Backend → Mid-Level → Senior → Architect → CTO'],
        pros: ['High salary', 'Complex problems', 'System design skills', 'Scalability'],
        cons: ['Less visual', 'On-call duties', 'Complex debugging', 'Performance pressure']
    },
    'Full Stack Developer': {
        description: 'Work on both frontend and backend, handling complete application development',
        salary: {
            india: { min: 500000, max: 2000000, currency: '₹' },
            global: { min: 70000, max: 160000, currency: '$' }
        },
        difficulty: 'High',
        growth: 'Very High',
        workLifeBalance: 'Medium',
        demand: 'Extremely High',
        education: 'Bachelor in CS/IT',
        keySkills: ['JavaScript', 'React', 'Node.js', 'SQL', 'Git', 'DevOps basics'],
        industries: ['All Tech Industries', 'Startups', 'Agencies', 'Consulting'],
        careerPath: ['Junior Full Stack → Mid-Level → Senior → Tech Lead → CTO'],
        pros: ['Versatile skills', 'High demand', 'Complete ownership', 'Startup opportunities'],
        cons: ['Broad knowledge needed', 'Jack of all trades', 'Heavy workload']
    },
    'Data Scientist': {
        description: 'Analyze data, build predictive models, and derive insights for business decisions',
        salary: {
            india: { min: 600000, max: 2500000, currency: '₹' },
            global: { min: 80000, max: 180000, currency: '$' }
        },
        difficulty: 'High',
        growth: 'Extremely High',
        workLifeBalance: 'Good',
        demand: 'Extremely High',
        education: 'Bachelor/Master in CS/Math/Statistics',
        keySkills: ['Python', 'Machine Learning', 'Statistics', 'Data Analysis', 'SQL'],
        industries: ['Tech', 'Finance', 'Healthcare', 'E-commerce', 'Consulting'],
        careerPath: ['Junior Data Scientist → Senior → Lead → Principal → Chief Data Officer'],
        pros: ['High salary', 'Impactful work', 'Growing field', 'Research opportunities'],
        cons: ['Requires strong math', 'Data cleaning tedious', 'Constant learning']
    },
    'Mobile Developer': {
        description: 'Create mobile applications for iOS and Android platforms',
        salary: {
            india: { min: 400000, max: 1600000, currency: '₹' },
            global: { min: 65000, max: 150000, currency: '$' }
        },
        difficulty: 'Medium-High',
        growth: 'High',
        workLifeBalance: 'Good',
        demand: 'High',
        education: 'Bachelor in CS/IT or Self-Taught',
        keySkills: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Mobile UI/UX'],
        industries: ['Tech', 'Gaming', 'E-commerce', 'Health Tech', 'Fintech'],
        careerPath: ['Junior Mobile Dev → Mid-Level → Senior → Mobile Architect'],
        pros: ['Growing mobile market', 'Creative', 'Direct user impact', 'Good pay'],
        cons: ['Platform fragmentation', 'App store policies', 'Device testing']
    },
    'DevOps Engineer': {
        description: 'Automate deployment, manage infrastructure, and ensure system reliability',
        salary: {
            india: { min: 600000, max: 2200000, currency: '₹' },
            global: { min: 75000, max: 170000, currency: '$' }
        },
        difficulty: 'High',
        growth: 'Very High',
        workLifeBalance: 'Medium',
        demand: 'Very High',
        education: 'Bachelor in CS/IT',
        keySkills: ['Linux', 'Docker', 'Kubernetes', 'CI/CD', 'AWS', 'Terraform'],
        industries: ['Tech', 'Cloud Services', 'Fintech', 'Enterprise', 'Startups'],
        careerPath: ['Junior DevOps → Mid-Level → Senior → DevOps Architect → SRE'],
        pros: ['High demand', 'Excellent salary', 'Problem-solving', 'Automation'],
        cons: ['On-call stress', 'Incident management', 'Steep learning curve']
    },
    'UI/UX Designer': {
        description: 'Design user interfaces and experiences that are intuitive and beautiful',
        salary: {
            india: { min: 350000, max: 1400000, currency: '₹' },
            global: { min: 55000, max: 130000, currency: '$' }
        },
        difficulty: 'Medium',
        growth: 'High',
        workLifeBalance: 'Excellent',
        demand: 'High',
        education: 'Design/HCI degree or Portfolio',
        keySkills: ['Figma', 'UI/UX Design', 'User Research', 'Prototyping', 'Design Systems'],
        industries: ['Tech', 'E-commerce', 'Media', 'Gaming', 'Consulting'],
        careerPath: ['Junior Designer → Mid-Level → Senior → Lead Designer → Design Director'],
        pros: ['Creative work', 'User impact', 'Portfolio-based', 'Growing field'],
        cons: ['Subjective feedback', 'Client revisions', 'Design trends change']
    },
    'Digital Marketer': {
        description: 'Promote products and services through digital channels and strategies',
        salary: {
            india: { min: 250000, max: 1000000, currency: '₹' },
            global: { min: 45000, max: 100000, currency: '$' }
        },
        difficulty: 'Low-Medium',
        growth: 'High',
        workLifeBalance: 'Good',
        demand: 'Very High',
        education: 'Any degree + Marketing courses',
        keySkills: ['SEO', 'Content Marketing', 'Social Media', 'Analytics', 'Copywriting'],
        industries: ['All Industries', 'Agencies', 'E-commerce', 'Startups', 'Media'],
        careerPath: ['Junior Marketer → Mid-Level → Senior → Marketing Manager → CMO'],
        pros: ['Creative + analytical', 'No coding needed', 'Versatile', 'Business impact'],
        cons: ['Algorithm changes', 'Budget pressure', 'Metrics-driven', 'Competitive']
    },
    'Product Manager': {
        description: 'Define product vision, strategy, and roadmap while leading cross-functional teams',
        salary: {
            india: { min: 800000, max: 3500000, currency: '₹' },
            global: { min: 90000, max: 200000, currency: '$' }
        },
        difficulty: 'High',
        growth: 'Very High',
        workLifeBalance: 'Medium',
        demand: 'Very High',
        education: 'Bachelor/MBA + Product Experience',
        keySkills: ['Product Strategy', 'User Research', 'Data Analysis', 'Communication', 'Leadership'],
        industries: ['Tech', 'Fintech', 'E-commerce', 'SaaS', 'Startups'],
        careerPath: ['Associate PM → PM → Senior PM → Director → VP Product → CPO'],
        pros: ['High impact', 'Strategic work', 'Top salaries', 'Leadership'],
        cons: ['High pressure', 'Stakeholder management', 'Long hours', 'Success metrics']
    },
    'Cyber Security Analyst': {
        description: 'Protect systems and data from cyber threats and security breaches',
        salary: {
            india: { min: 500000, max: 2000000, currency: '₹' },
            global: { min: 70000, max: 160000, currency: '$' }
        },
        difficulty: 'High',
        growth: 'Very High',
        workLifeBalance: 'Medium',
        demand: 'Extremely High',
        education: 'Bachelor in CS/IT + Security Certifications',
        keySkills: ['Network Security', 'Penetration Testing', 'Linux', 'Python', 'Incident Response'],
        industries: ['All Industries', 'Government', 'Finance', 'Defense', 'Consulting'],
        careerPath: ['Junior Analyst → Mid-Level → Senior → Security Architect → CISO'],
        pros: ['Critical role', 'High demand', 'Job security', 'Excellent pay'],
        cons: ['High stress', 'Constant learning', 'On-call duties', 'Threat landscape']
    }
};

// Career categories
export const careerCategories = {
    technology: ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Mobile Developer', 'DevOps Engineer'],
    data: ['Data Scientist', 'Data Analyst', 'ML Engineer', 'AI Researcher'],
    design: ['UI/UX Designer', 'Graphic Designer', 'Product Designer'],
    business: ['Product Manager', 'Business Analyst', 'Project Manager'],
    marketing: ['Digital Marketer', 'Content Strategist', 'SEO Specialist'],
    security: ['Cyber Security Analyst', 'Security Engineer', 'Ethical Hacker']
};
