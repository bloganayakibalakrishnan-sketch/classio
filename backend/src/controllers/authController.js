import User from '../models/User.js';
import jwt from 'jsonwebtoken';

const generateToken = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET || 'secret', {
    expiresIn: '30d'
  });

  res.cookie('jwt', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });
};

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    
    // Default to student if not specified. Admins should ideally be created manually or via a secure route.
    const userRole = role || 'Student'; 

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({ name, email, password, role: userRole });
    if (user) {
      generateToken(res, user._id);
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
      generateToken(res, user._id);
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const logoutUser = (req, res) => {
  res.cookie('jwt', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    expires: new Date(0),
  });
  res.status(200).json({ message: 'Logged out successfully' });
};

export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      user.name = req.body.name || user.name;
      user.email = req.body.email || user.email;

      if (req.body.password) {
        user.password = req.body.password;
      }

      const updatedUser = await user.save();
      
      generateToken(res, updatedUser._id);

      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const seedDatabaseController = async (req, res) => {
  try {
    const Course = (await import('../models/Course.js')).default;
    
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
    await Course.create({
      title: 'Introduction to React',
      description: 'Learn the basics of modern React including Hooks and Context API.',
      instructor: instructor._id,
      content: [
        { title: 'Welcome to React', type: 'video', url: 'https://example.com/video1' },
      ]
    });

    res.status(200).json({
      message: 'Database seeded successfully via API!',
      accounts: {
        admin: admin.email,
        instructor: instructor.email,
        student: student.email
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

