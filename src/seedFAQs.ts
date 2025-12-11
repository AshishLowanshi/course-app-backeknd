import dotenv from 'dotenv';
import { connectDB } from './config/database';
import FAQ from './models/FAQ';

dotenv.config();

const faqs = [
    // General FAQs
    {
        question: "What is this platform about?",
        answer: "Our platform is an online learning marketplace where you can discover, learn, and master new skills through high-quality courses taught by expert instructors.",
        category: "General",
        order: 1
    },
    {
        question: "How do I get started?",
        answer: "Simply create an account, browse our course catalog, and enroll in courses that interest you. You can start learning immediately after enrollment.",
        category: "General",
        order: 2
    },
    {
        question: "Is there a mobile app available?",
        answer: "Currently, our platform is web-based and fully responsive, working seamlessly on all devices including smartphones and tablets. A dedicated mobile app is in development.",
        category: "General",
        order: 3
    },

    // Course FAQs
    {
        question: "How do I enroll in a course?",
        answer: "Browse our course catalog, select a course you're interested in, and click the 'Enroll Now' or 'Add to Cart' button. Complete the checkout process to gain instant access.",
        category: "Courses",
        order: 1
    },
    {
        question: "Can I preview courses before purchasing?",
        answer: "Yes! Most courses offer free preview lessons. Look for the 'Preview' button on the course detail page to watch sample content before enrolling.",
        category: "Courses",
        order: 2
    },
    {
        question: "How long do I have access to a course?",
        answer: "Once you enroll in a course, you have lifetime access to all course materials, including future updates and additions.",
        category: "Courses",
        order: 3
    },
    {
        question: "Do courses have deadlines?",
        answer: "No, our courses are self-paced. You can learn at your own speed and on your own schedule.",
        category: "Courses",
        order: 4
    },
    {
        question: "Will I receive a certificate?",
        answer: "Yes, upon completing a course, you'll receive a certificate of completion that you can share on LinkedIn and add to your resume.",
        category: "Courses",
        order: 5
    },

    // Payment FAQs
    {
        question: "What payment methods do you accept?",
        answer: "We accept all major credit cards, debit cards, and popular payment gateways including PayPal, Stripe, and Razorpay.",
        category: "Payment",
        order: 1
    },
    {
        question: "Is my payment information secure?",
        answer: "Absolutely! We use industry-standard encryption and never store your complete payment details. All transactions are processed through secure, PCI-compliant payment gateways.",
        category: "Payment",
        order: 2
    },
    {
        question: "Can I get a refund?",
        answer: "Yes, we offer a 30-day money-back guarantee. If you're not satisfied with a course, you can request a full refund within 30 days of purchase.",
        category: "Payment",
        order: 3
    },
    {
        question: "Do you offer discounts or promotions?",
        answer: "Yes! We regularly offer discounts and promotions. Subscribe to our newsletter or follow us on social media to stay updated on the latest deals.",
        category: "Payment",
        order: 4
    },

    // Account FAQs
    {
        question: "How do I reset my password?",
        answer: "Click on 'Forgot Password' on the login page, enter your email address, and we'll send you instructions to reset your password.",
        category: "Account",
        order: 1
    },
    {
        question: "Can I change my email address?",
        answer: "Yes, you can update your email address in your account settings. Go to Profile > Settings > Account Information.",
        category: "Account",
        order: 2
    },
    {
        question: "How do I delete my account?",
        answer: "You can delete your account from Settings > Account > Delete Account. Please note that this action is permanent and cannot be undone.",
        category: "Account",
        order: 3
    },

    // Technical FAQs
    {
        question: "What are the system requirements?",
        answer: "Our platform works on any modern web browser (Chrome, Firefox, Safari, Edge). For the best experience, we recommend using the latest version of your preferred browser.",
        category: "Technical",
        order: 1
    },
    {
        question: "I'm having trouble playing videos. What should I do?",
        answer: "Try clearing your browser cache, disabling browser extensions, or switching to a different browser. If the issue persists, contact our support team.",
        category: "Technical",
        order: 2
    },
    {
        question: "Can I download course videos?",
        answer: "Some courses allow video downloads for offline viewing. Look for the download icon next to the video player. This feature is available on select courses.",
        category: "Technical",
        order: 3
    }
];

const seedFAQs = async () => {
    try {
        await connectDB();

        // Clear existing FAQs
        await FAQ.deleteMany({});
        console.log('🗑️  Existing FAQs deleted');

        // Insert new FAQs
        await FAQ.insertMany(faqs);
        console.log(`✅ ${faqs.length} FAQs seeded successfully`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding FAQs:', error);
        process.exit(1);
    }
};

seedFAQs();
