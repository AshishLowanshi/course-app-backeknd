import dotenv from 'dotenv';
import { connectDB } from './config/database';
import Course from './models/Course';

dotenv.config();

const courses = [
    {
        id: 1,
        title: 'Foundations Booster',
        subtitle: 'Kickstart your prep with the core basics',
        description: 'Master the fundamental concepts required for competitive exams with our comprehensive foundation course.',
        instructor: { name: 'Dr. Rajesh Kumar', title: 'Senior Faculty, 15+ years experience' },
        price: 1009,
        strikePrice: 3570,
        discountLabel: '71% OFF',
        rating: 4.7,
        reviewCount: 1234,
        students: 5678,
        duration: '8 weeks',
        level: 'Beginner',
        category: 'Foundation',
        thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500',
        tags: ['LIVE CLASS', 'TESTS', 'FILES'],
        whatYouLearn: ['Core mathematical concepts', 'Problem-solving techniques', 'Time management strategies', 'Exam pattern understanding'],
        requirements: ['Basic understanding of mathematics', 'Commitment to regular practice'],
        curriculum: [
            { title: 'Week 1-2: Mathematics Basics', lessons: ['Algebra fundamentals', 'Geometry basics', 'Number systems'] },
            { title: 'Week 3-4: Advanced Concepts', lessons: ['Calculus introduction', 'Statistics', 'Probability'] }
        ]
    },
    {
        id: 2,
        title: 'Math Essentials (GATE 2025/26)',
        subtitle: 'Concepts, examples and practice sets',
        description: 'Complete mathematics preparation for GATE with detailed concepts and extensive practice.',
        instructor: { name: 'Prof. Anita Sharma', title: 'IIT Alumni, GATE Expert' },
        price: 1009,
        strikePrice: 2069,
        discountLabel: '49% OFF',
        rating: 4.8,
        reviewCount: 892,
        students: 3456,
        duration: '12 weeks',
        level: 'Intermediate',
        category: 'GATE Preparation',
        thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=500',
        tags: ['LIVE CLASS', 'FILES'],
        whatYouLearn: ['GATE mathematics syllabus', 'Previous year questions', 'Mock test strategies', 'Shortcut techniques'],
        requirements: ['Engineering mathematics background', 'GATE exam registration']
    },
    {
        id: 3,
        title: 'Cracker Combo Advanced',
        subtitle: 'Target 65+ with strategy and mock drills',
        description: 'Advanced course designed to help you score 65+ marks with proven strategies and intensive practice.',
        instructor: { name: 'Dr. Vikram Singh', title: 'Top Ranker, 99.9 percentile' },
        price: 3009,
        strikePrice: 7509,
        discountLabel: '59% OFF',
        rating: 4.9,
        reviewCount: 2156,
        students: 8901,
        duration: '16 weeks',
        level: 'Advanced',
        category: 'Advanced Preparation',
        thumbnail: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500',
        tags: ['LIVE CLASS', 'TESTS', 'FILES'],
        whatYouLearn: ['Advanced problem solving', 'Time optimization techniques', 'Full-length mock tests', 'Personalized feedback'],
        requirements: ['Completed foundation course', 'Strong basics in all subjects']
    },
    {
        id: 4,
        title: 'Data Structures Masterclass',
        subtitle: 'Learn DSA from scratch to advanced',
        description: 'Comprehensive course covering all data structures and algorithms needed for coding interviews.',
        instructor: { name: 'Amit Verma', title: 'Google SDE, Competitive Programmer' },
        price: 1499,
        strikePrice: 4999,
        discountLabel: '70% OFF',
        rating: 4.6,
        reviewCount: 3421,
        students: 12456,
        duration: '10 weeks',
        level: 'Intermediate',
        category: 'Programming',
        thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500',
        tags: ['LIVE CLASS', 'TESTS', 'FILES']
    },
    {
        id: 5,
        title: 'Web Development Bootcamp',
        subtitle: 'Full-stack development from basics to deployment',
        description: 'Learn HTML, CSS, JavaScript, React, Node.js and deploy real-world projects.',
        instructor: { name: 'Priya Patel', title: 'Full Stack Developer, 10+ years' },
        price: 2499,
        strikePrice: 6999,
        discountLabel: '64% OFF',
        rating: 4.7,
        reviewCount: 5678,
        students: 15234,
        duration: '14 weeks',
        level: 'Beginner',
        category: 'Web Development',
        thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500',
        tags: ['LIVE CLASS', 'FILES', 'PROJECTS']
    },
    {
        id: 6,
        title: 'Machine Learning A-Z',
        subtitle: 'Master ML algorithms and deep learning',
        description: 'Complete machine learning course with Python, TensorFlow, and real-world projects.',
        instructor: { name: 'Dr. Suresh Iyer', title: 'AI Researcher, PhD in ML' },
        price: 3499,
        strikePrice: 9999,
        discountLabel: '65% OFF',
        rating: 4.9,
        reviewCount: 4567,
        students: 9876,
        duration: '20 weeks',
        level: 'Advanced',
        category: 'Data Science',
        thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=500',
        tags: ['LIVE CLASS', 'TESTS', 'PROJECTS']
    },
    {
        id: 7,
        title: 'Python for Beginners',
        subtitle: 'Start your programming journey with Python',
        description: 'Learn Python programming from scratch with hands-on projects and exercises.',
        instructor: { name: 'Rahul Mehta', title: 'Python Developer, Tech Educator' },
        price: 799,
        strikePrice: 1999,
        discountLabel: '60% OFF',
        rating: 4.5,
        reviewCount: 2345,
        students: 18901,
        duration: '6 weeks',
        level: 'Beginner',
        category: 'Programming',
        thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=500',
        tags: ['LIVE CLASS', 'FILES']
    },
    {
        id: 8,
        title: 'Digital Marketing Pro',
        subtitle: 'SEO, Social Media, and Content Marketing',
        description: 'Master digital marketing strategies to grow your business or career.',
        instructor: { name: 'Neha Gupta', title: 'Digital Marketing Expert, 8+ years' },
        price: 1799,
        strikePrice: 4499,
        discountLabel: '60% OFF',
        rating: 4.4,
        reviewCount: 1876,
        students: 7654,
        duration: '8 weeks',
        level: 'Intermediate',
        category: 'Marketing',
        thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500',
        tags: ['LIVE CLASS', 'FILES', 'CERTIFICATION']
    },
    {
        id: 9,
        title: 'Cloud Computing with AWS',
        subtitle: 'Master AWS services and cloud architecture',
        description: 'Learn AWS cloud services, deployment, and become AWS certified.',
        instructor: { name: 'Karthik Reddy', title: 'AWS Solutions Architect, Cloud Expert' },
        price: 2999,
        strikePrice: 7999,
        discountLabel: '62% OFF',
        rating: 4.8,
        reviewCount: 3210,
        students: 6543,
        duration: '12 weeks',
        level: 'Intermediate',
        category: 'Cloud Computing',
        thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500',
        tags: ['LIVE CLASS', 'TESTS', 'CERTIFICATION']
    },
    {
        id: 10,
        title: 'UI/UX Design Fundamentals',
        subtitle: 'Design beautiful and user-friendly interfaces',
        description: 'Learn design principles, Figma, prototyping, and user research.',
        instructor: { name: 'Sneha Kapoor', title: 'Senior UX Designer, Design Lead' },
        price: 1299,
        strikePrice: 3499,
        discountLabel: '63% OFF',
        rating: 4.6,
        reviewCount: 2987,
        students: 8765,
        duration: '8 weeks',
        level: 'Beginner',
        category: 'Design',
        thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500',
        tags: ['LIVE CLASS', 'FILES', 'PROJECTS']
    },
    {
        id: 11,
        title: 'Cybersecurity Essentials',
        subtitle: 'Protect systems and networks from threats',
        description: 'Learn ethical hacking, network security, and cybersecurity best practices.',
        instructor: { name: 'Arjun Nair', title: 'Certified Ethical Hacker, Security Expert' },
        price: 2199,
        strikePrice: 5999,
        discountLabel: '63% OFF',
        rating: 4.7,
        reviewCount: 1654,
        students: 4321,
        duration: '10 weeks',
        level: 'Intermediate',
        category: 'Cybersecurity',
        thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=500',
        tags: ['LIVE CLASS', 'TESTS', 'CERTIFICATION']
    },
    {
        id: 12,
        title: 'Mobile App Development',
        subtitle: 'Build iOS and Android apps with React Native',
        description: 'Create cross-platform mobile applications and publish to app stores.',
        instructor: { name: 'Deepak Sharma', title: 'Mobile Dev Expert, 12+ years' },
        price: 1999,
        strikePrice: 5499,
        discountLabel: '64% OFF',
        rating: 4.5,
        reviewCount: 2456,
        students: 7890,
        duration: '12 weeks',
        level: 'Intermediate',
        category: 'Mobile Development',
        thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500',
        tags: ['LIVE CLASS', 'FILES', 'PROJECTS']
    },
    {
        id: 13,
        title: 'Business Analytics with Excel',
        subtitle: 'Data analysis and visualization for business',
        description: 'Master Excel for business analytics, dashboards, and data-driven decisions.',
        instructor: { name: 'Pooja Singh', title: 'Business Analyst, Data Expert' },
        price: 999,
        strikePrice: 2499,
        discountLabel: '60% OFF',
        rating: 4.3,
        reviewCount: 1543,
        students: 9876,
        duration: '6 weeks',
        level: 'Beginner',
        category: 'Business',
        thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500',
        tags: ['LIVE CLASS', 'FILES']
    },
    {
        id: 14,
        title: 'DevOps Engineering Complete',
        subtitle: 'CI/CD, Docker, Kubernetes, and automation',
        description: 'Learn DevOps tools and practices to streamline software delivery.',
        instructor: { name: 'Vivek Kumar', title: 'DevOps Engineer, Cloud Architect' },
        price: 2799,
        strikePrice: 7499,
        discountLabel: '63% OFF',
        rating: 4.8,
        reviewCount: 2876,
        students: 5432,
        duration: '14 weeks',
        level: 'Advanced',
        category: 'DevOps',
        thumbnail: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=500',
        tags: ['LIVE CLASS', 'TESTS', 'PROJECTS']
    },
    {
        id: 15,
        title: 'Blockchain Development',
        subtitle: 'Build decentralized apps and smart contracts',
        description: 'Learn blockchain technology, Ethereum, Solidity, and Web3 development.',
        instructor: { name: 'Rohan Desai', title: 'Blockchain Developer, Web3 Expert' },
        price: 3299,
        strikePrice: 8999,
        discountLabel: '63% OFF',
        rating: 4.6,
        reviewCount: 1987,
        students: 3456,
        duration: '16 weeks',
        level: 'Advanced',
        category: 'Blockchain',
        thumbnail: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=500',
        tags: ['LIVE CLASS', 'TESTS', 'PROJECTS']
    }
];

const seedCourses = async () => {
    try {
        await connectDB();

        // Clear existing courses
        await Course.deleteMany({});
        console.log('🗑️  Existing courses deleted');

        // Insert new courses
        const createdCourses = await Course.insertMany(courses);
        console.log(`✅ ${createdCourses.length} courses seeded successfully`);

        console.log('\n📚 Seeded Courses:');
        createdCourses.forEach((course, index) => {
            console.log(`${index + 1}. ${course.title} - ₹${course.price} (${course.category})`);
        });

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding courses:', error);
        process.exit(1);
    }
};

seedCourses();
