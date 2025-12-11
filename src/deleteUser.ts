import dotenv from 'dotenv';
import { connectDB } from './config/database';
import User from './models/User';

dotenv.config();

const deleteUser = async (email: string) => {
    try {
        await connectDB();

        console.log(`\n🔍 Searching for user: ${email}`);

        const user = await User.findOne({ email });

        if (!user) {
            console.log(`❌ User not found: ${email}`);
            process.exit(0);
        }

        console.log(`✅ Found user: ${user.firstName} ${user.lastName} (${user.email})`);

        await User.deleteOne({ email });

        console.log(`🗑️  User deleted successfully: ${email}\n`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Error deleting user:', error);
        process.exit(1);
    }
};

// Get email from command line argument or use default
const emailToDelete = process.argv[2] || 'abc@gmail.com';

deleteUser(emailToDelete);
