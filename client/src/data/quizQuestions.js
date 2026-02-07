// Career quiz questions with scoring logic
export const careerQuizQuestions = [
    {
        id: 1,
        question: "What type of work excites you the most?",
        category: "interest",
        options: [
            { text: "Building websites and apps people use daily", scores: { 'Frontend Developer': 3, 'Full Stack Developer': 2, 'UI/UX Designer': 2 } },
            { text: "Working with data and finding patterns", scores: { 'Data Scientist': 3, 'Backend Developer': 2 } },
            { text: "Creating beautiful designs and user experiences", scores: { 'UI/UX Designer': 3, 'Frontend Developer': 1 } },
            { text: "Solving complex system and infrastructure problems", scores: { 'DevOps Engineer': 3, 'Backend Developer': 2 } }
        ]
    },
    {
        id: 2,
        question: "How comfortable are you with mathematics and statistics?",
        category: "skills",
        options: [
            { text: "Very comfortable, I love working with numbers", scores: { 'Data Scientist': 3, 'Backend Developer': 1 } },
            { text: "Moderate, can handle when needed", scores: { 'Full Stack Developer': 2, 'Frontend Developer': 1 } },
            { text: "Basic level is fine for me", scores: { 'Frontend Developer': 2, 'UI/UX Designer': 1 } },
            { text: "Prefer to avoid complex math", scores: { 'Digital Marketer': 2, 'UI/UX Designer': 3 } }
        ]
    },
    {
        id: 3,
        question: "Which best describes your problem-solving approach?",
        category: "thinking",
        options: [
            { text: "Analytical and data-driven", scores: { 'Data Scientist': 3, 'Product Manager': 2 } },
            { text: "Creative and visual", scores: { 'UI/UX Designer': 3, 'Frontend Developer': 2 } },
            { text: "Systematic and methodical", scores: { 'Backend Developer': 3, 'DevOps Engineer': 2 } },
            { text: "People-focused and collaborative", scores: { 'Product Manager': 3, 'Digital Marketer': 2 } }
        ]
    },
    {
        id: 4,
        question: "How do you prefer to work?",
        category: "workstyle",
        options: [
            { text: "Independently with minimal supervision", scores: { 'Backend Developer': 2, 'Data Scientist': 2, 'DevOps Engineer': 2 } },
            { text: "In teams with constant collaboration", scores: { 'Product Manager': 3, 'Frontend Developer': 2 } },
            { text: "Mix of both depending on project", scores: { 'Full Stack Developer': 3, 'UI/UX Designer': 2 } },
            { text: "Leading and coordinating with others", scores: { 'Product Manager': 3, 'Digital Marketer': 1 } }
        ]
    },
    {
        id: 5,
        question: "What's your comfort level with coding?",
        category: "technical",
        options: [
            { text: "Love coding, want to do it all day", scores: { 'Backend Developer': 3, 'Full Stack Developer': 3, 'Frontend Developer': 2 } },
            { text: "Enjoy coding for visual results", scores: { 'Frontend Developer': 3, 'Mobile Developer': 2 } },
            { text: "Comfortable but not my primary interest", scores: { 'Data Scientist': 2, 'UI/UX Designer': 1 } },
            { text: "Prefer minimal coding", scores: { 'UI/UX Designer': 2, 'Digital Marketer': 3, 'Product Manager': 2 } }
        ]
    },
    {
        id: 6,
        question: "Which environment appeals to you most?",
        category: "environment",
        options: [
            { text: "Fast-paced startup with rapid changes", scores: { 'Full Stack Developer': 3, 'Product Manager': 2 } },
            { text: "Research-focused with deep technical work", scores: { 'Data Scientist': 3, 'Backend Developer': 2 } },
            { text: "Creative agency with diverse projects", scores: { 'UI/UX Designer': 3, 'Frontend Developer': 2 } },
            { text: "Stable enterprise with established processes", scores: { 'DevOps Engineer': 2, 'Cyber Security Analyst': 3 } }
        ]
    },
    {
        id: 7,
        question: "What motivates you in your career?",
        category: "motivation",
        options: [
            { text: "Creating things people love using", scores: { 'Frontend Developer': 3, 'UI/UX Designer': 3, 'Mobile Developer': 2 } },
            { text: "Solving complex technical challenges", scores: { 'Backend Developer': 3, 'DevOps Engineer': 3 } },
            { text: "Impact on business and users", scores: { 'Product Manager': 3, 'Digital Marketer': 2 } },
            { text: "Discovering insights from data", scores: { 'Data Scientist': 3 } }
        ]
    },
    {
        id: 8,
        question: "How do you handle learning new technologies?",
        category: "learning",
        options: [
            { text: "Excited to learn, adapt quickly", scores: { 'Full Stack Developer': 3, 'Frontend Developer': 2 } },
            { text: "Prefer mastering few technologies deeply", scores: { 'Backend Developer': 2, 'Data Scientist': 2 } },
            { text: "Learn what's needed for the job", scores: { 'DevOps Engineer': 2, 'Mobile Developer': 2 } },
            { text: "Focus on principles over specific tools", scores: { 'Product Manager': 2, 'UI/UX Designer': 2 } }
        ]
    },
    {
        id: 9,
        question: "What's your ideal project outcome?",
        category: "outcome",
        options: [
            { text: "Beautiful, intuitive user interface", scores: { 'UI/UX Designer': 3, 'Frontend Developer': 3 } },
            { text: "Scalable, efficient backend system", scores: { 'Backend Developer': 3, 'DevOps Engineer': 2 } },
            { text: "Data-driven insights and predictions", scores: { 'Data Scientist': 3 } },
            { text: "Successful product launch and growth", scores: { 'Product Manager': 3, 'Digital Marketer': 2 } }
        ]
    },
    {
        id: 10,
        question: "Which tools would you enjoy working with?",
        category: "tools",
        options: [
            { text: "Figma, Adobe XD, design systems", scores: { 'UI/UX Designer': 3, 'Frontend Developer': 1 } },
            { text: "Python, databases, data visualization", scores: { 'Data Scientist': 3, 'Backend Developer': 1 } },
            { text: "Docker, Kubernetes, cloud platforms", scores: { 'DevOps Engineer': 3 } },
            { text: "React, CSS frameworks, JavaScript", scores: { 'Frontend Developer': 3, 'Full Stack Developer': 2 } }
        ]
    },
    {
        id: 11,
        question: "How do you feel about working with deadlines?",
        category: "pressure",
        options: [
            { text: "Thrive under pressure and tight deadlines", scores: { 'Full Stack Developer': 2, 'Product Manager': 2 } },
            { text: "Prefer steady pace with clear timelines", scores: { 'Backend Developer': 2, 'Data Scientist': 2 } },
            { text: "Flexible, can adapt to both", scores: { 'Frontend Developer': 2, 'DevOps Engineer': 2 } },
            { text: "Like time for creative exploration", scores: { 'UI/UX Designer': 3, 'Digital Marketer': 1 } }
        ]
    },
    {
        id: 12,
        question: "What's your communication preference?",
        category: "communication",
        options: [
            { text: "Presenting ideas to stakeholders", scores: { 'Product Manager': 3, 'UI/UX Designer': 2 } },
            { text: "Technical documentation and code reviews", scores: { 'Backend Developer': 3, 'DevOps Engineer': 2 } },
            { text: "User interviews and research", scores: { 'UI/UX Designer': 3, 'Product Manager': 2 } },
            { text: "Marketing copy and content creation", scores: { 'Digital Marketer': 3 } }
        ]
    },
    {
        id: 13,
        question: "Which aspect of technology excites you?",
        category: "interest",
        options: [
            { text: "How things look and feel to users", scores: { 'UI/UX Designer': 3, 'Frontend Developer': 2 } },
            { text: "How systems work behind the scenes", scores: { 'Backend Developer': 3, 'DevOps Engineer': 2 } },
            { text: "Insights hidden in data", scores: { 'Data Scientist': 3 } },
            { text: "Mobile app experiences", scores: { 'Mobile Developer': 3, 'Frontend Developer': 1 } }
        ]
    },
    {
        id: 14,
        question: "What's your ideal work-life balance?",
        category: "lifestyle",
        options: [
            { text: "Willing to work long hours for growth", scores: { 'Full Stack Developer': 2, 'Product Manager': 2 } },
            { text: "Prefer strict 9-5 schedule", scores: { 'UI/UX Designer': 2, 'Digital Marketer': 2 } },
            { text: "Flexible hours, results matter", scores: { 'Frontend Developer': 2, 'Data Scientist': 2 } },
            { text: "On-call when needed, steady otherwise", scores: { 'DevOps Engineer': 2, 'Backend Developer': 1 } }
        ]
    },
    {
        id: 15,
        question: "What's your stance on continuous learning?",
        category: "growth",
        options: [
            { text: "Love learning, technologies change fast", scores: { 'Full Stack Developer': 3, 'Frontend Developer': 2 } },
            { text: "Deep expertise in core fundamentals", scores: { 'Backend Developer': 2, 'Data Scientist': 2 } },
            { text: "Learn trends and user behavior", scores: { 'UI/UX Designer': 2, 'Digital Marketer': 2 } },
            { text: "Strategic learning for business impact", scores: { 'Product Manager': 3 } }
        ]
    }
];

// Function to calculate quiz results
export const calculateQuizResults = (answers) => {
    const scores = {};

    answers.forEach((answer, index) => {
        const question = careerQuizQuestions[index];
        const selectedOption = question.options[answer];

        Object.entries(selectedOption.scores).forEach(([career, points]) => {
            scores[career] = (scores[career] || 0) + points;
        });
    });

    // Convert to array and sort by score
    const sortedCareers = Object.entries(scores)
        .map(([career, score]) => ({ career, score }))
        .sort((a, b) => b.score - a.score);

    return sortedCareers.slice(0, 3); // Return top 3
};
