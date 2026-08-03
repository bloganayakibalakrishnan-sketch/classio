import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Course from './models/Course.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://classio-user:Password123@classio-cluster.za0mpvg.mongodb.net/?appName=Classio-cluster');
    
    // Clear existing data
    await User.deleteMany();
    await Course.deleteMany();

    // Create Admin
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@classio.com',
      password: 'password123',
      role: 'Admin',
      isVerified: true
    });

    // Create Instructor
    const instructor = await User.create({
      name: 'John Instructor',
      email: 'instructor@classio.com',
      password: 'password123',
      role: 'Instructor',
      isVerified: true
    });

    // Create Student
    const student = await User.create({
      name: 'Jane Student',
      email: 'student@classio.com',
      password: 'password123',
      role: 'Student',
      isVerified: true
    });

    // Create sample course
    const course = await Course.create({
      title: 'Introduction to React',
      description: 'Learn the basics of modern React including Hooks and Context API.',
      instructor: instructor._id,
      content: [
        { title: 'Welcome to React', type: 'video', url: 'https://example.com/video1' },
      ]
    });

    console.log('Sample Data Seeded Successfully!');
    console.log(`Admin Login: ${admin.email}`);
    console.log(`Instructor Login: ${instructor.email}`);
    console.log(`Student Login: ${student.email}`);
    
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();
