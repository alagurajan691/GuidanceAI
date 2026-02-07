// Comprehensive course database with learning resources
export const coursesDatabase = {
    'Frontend Developer': [
        {
            title: 'HTML & CSS for Beginners',
            platform: 'FreeCodeCamp',
            url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/',
            type: 'free',
            duration: '300 hours',
            level: 'Beginner',
            rating: 4.8
        },
        {
            title: 'JavaScript - The Complete Guide 2024',
            platform: 'Udemy',
            url: 'https://www.udemy.com/course/javascript-the-complete-guide-2020-beginner-advanced/',
            type: 'paid',
            duration: '52 hours',
            level: 'Beginner to Advanced',
            rating: 4.7
        },
        {
            title: 'React - The Complete Guide',
            platform: 'Udemy',
            url: 'https://www.udemy.com/course/react-the-complete-guide-incl-redux/',
            type: 'paid',
            duration: '48 hours',
            level: 'Intermediate',
            rating: 4.8
        },
        {
            title: 'Modern React with Redux',
            platform: 'Udemy',
            url: 'https://www.udemy.com/course/react-redux/',
            type: 'paid',
            duration: '52 hours',
            level: 'Intermediate',
            rating: 4.7
        },
        {
            title: 'Responsive Web Design',
            platform: 'YouTube',
            url: 'https://www.youtube.com/watch?v=srvUrASNj0s',
            type: 'free',
            duration: '4 hours',
            level: 'Beginner',
            rating: 4.9
        }
    ],
    'Backend Developer': [
        {
            title: 'Node.js, Express, MongoDB - The Complete Guide',
            platform: 'Udemy',
            url: 'https://www.udemy.com/course/nodejs-express-mongodb-bootcamp/',
            type: 'paid',
            duration: '42 hours',
            level: 'All Levels',
            rating: 4.8
        },
        {
            title: 'Python Backend Development',
            platform: 'Coursera',
            url: 'https://www.coursera.org/specializations/python-backend-development',
            type: 'paid',
            duration: '6 months',
            level: 'Intermediate',
            rating: 4.7
        },
        {
            title: 'RESTful API Design',
            platform: 'YouTube',
            url: 'https://www.youtube.com/watch?v=rtWH70_MMHM',
            type: 'free',
            duration: '2 hours',
            level: 'Intermediate',
            rating: 4.6
        },
        {
            title: 'Database Design Fundamentals',
            platform: 'FreeCodeCamp',
            url: 'https://www.freecodecamp.org/learn/relational-database/',
            type: 'free',
            duration: '300 hours',
            level: 'Beginner',
            rating: 4.8
        }
    ],
    'Data Scientist': [
        {
            title: 'Machine Learning by Andrew Ng',
            platform: 'Coursera',
            url: 'https://www.coursera.org/learn/machine-learning',
            type: 'free',
            duration: '61 hours',
            level: 'Beginner',
            rating: 4.9
        },
        {
            title: 'Python for Data Science and Machine Learning',
            platform: 'Udemy',
            url: 'https://www.udemy.com/course/python-for-data-science-and-machine-learning-bootcamp/',
            type: 'paid',
            duration: '25 hours',
            level: 'Intermediate',
            rating: 4.6
        },
        {
            title: 'Data Analysis with Python',
            platform: 'FreeCodeCamp',
            url: 'https://www.freecodecamp.org/learn/data-analysis-with-python/',
            type: 'free',
            duration: '300 hours',
            level: 'Intermediate',
            rating: 4.7
        },
        {
            title: 'TensorFlow Developer Certificate',
            platform: 'Coursera',
            url: 'https://www.coursera.org/professional-certificates/tensorflow-in-practice',
            type: 'paid',
            duration: '4 months',
            level: 'Advanced',
            rating: 4.8
        }
    ],
    'UI/UX Designer': [
        {
            title: 'UI/UX Design Specialization',
            platform: 'Coursera',
            url: 'https://www.coursera.org/specializations/ui-ux-design',
            type: 'paid',
            duration: '5 months',
            level: 'Beginner',
            rating: 4.7
        },
        {
            title: 'Figma UI UX Design Essentials',
            platform: 'Udemy',
            url: 'https://www.udemy.com/course/figma-ux-ui-design-user-experience-tutorial-course/',
            type: 'paid',
            duration: '10 hours',
            level: 'Beginner',
            rating: 4.8
        },
        {
            title: 'Complete Web & Mobile Designer',
            platform: 'Udemy',
            url: 'https://www.udemy.com/course/complete-web-designer-mobile-designer-zero-to-mastery/',
            type: 'paid',
            duration: '35 hours',
            level: 'All Levels',
            rating: 4.7
        },
        {
            title: 'User Experience Design Fundamentals',
            platform: 'YouTube',
            url: 'https://www.youtube.com/watch?v=wIuVvCuiJhU',
            type: 'free',
            duration: '3 hours',
            level: 'Beginner',
            rating: 4.6
        }
    ],
    'Full Stack Developer': [
        {
            title: 'The Complete 2024 Web Development Bootcamp',
            platform: 'Udemy',
            url: 'https://www.udemy.com/course/the-complete-web-development-bootcamp/',
            type: 'paid',
            duration: '65 hours',
            level: 'All Levels',
            rating: 4.7
        },
        {
            title: 'Full Stack Open 2024',
            platform: 'University of Helsinki',
            url: 'https://fullstackopen.com/',
            type: 'free',
            duration: '200 hours',
            level: 'Intermediate',
            rating: 4.9
        },
        {
            title: 'MERN Stack Development',
            platform: 'YouTube',
            url: 'https://www.youtube.com/watch?v=7CqJlxBYj-M',
            type: 'free',
            duration: '12 hours',
            level: 'Intermediate',
            rating: 4.7
        }
    ]
};

// Study plan templates
export const studyPlans = {
    daily: {
        beginner: [
            '30 min - Theory/Concepts',
            '1 hour - Hands-on Practice',
            '30 min - Build Small Project',
            'Total: ~2 hours/day'
        ],
        intermediate: [
            '1 hour - Advanced Concepts',
            '1.5 hours - Project Work',
            '30 min - Code Review/Debugging',
            'Total: ~3 hours/day'
        ],
        advanced: [
            '1 hour - Research & Learning',
            '2 hours - Complex Project Development',
            '1 hour - Best Practices & Optimization',
            'Total: ~4 hours/day'
        ]
    },
    weekly: {
        structure: [
            'Monday: New Concepts',
            'Tuesday: Practice Problems',
            'Wednesday: Mini Project',
            'Thursday: Advanced Topics',
            'Friday: Build & Deploy',
            'Weekend: Review & Revise'
        ]
    }
};
