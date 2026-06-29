// Run with: npm run seed
// Populates the database with sample projects and skills so the site isn't empty.
require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');
const Skill = require('./models/Skill');

const sampleProjects = [
  {
    title: 'E-Commerce Platform',
    description:
      'A full-featured online store with product catalog, cart, and checkout flow. Built with the MERN stack and integrated payment handling.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB'],
    imageUrl: 'https://via.placeholder.com/600x400?text=E-Commerce+Platform',
    githubUrl: 'https://github.com/yourusername/ecommerce-platform',
    liveUrl: '',
    featured: true,
    order: 1,
  },
  {
    title: 'Task Management App',
    description:
      'A Kanban-style task board with drag-and-drop, team collaboration, and real-time updates via WebSockets.',
    techStack: ['React', 'Express', 'Socket.io', 'PostgreSQL'],
    imageUrl: 'https://via.placeholder.com/600x400?text=Task+Manager',
    githubUrl: 'https://github.com/yourusername/task-manager',
    liveUrl: '',
    featured: true,
    order: 2,
  },
  {
    title: 'Weather Dashboard',
    description:
      'A responsive weather dashboard that pulls live data from a public API, with search history and saved locations.',
    techStack: ['JavaScript', 'HTML', 'CSS', 'REST API'],
    imageUrl: 'https://via.placeholder.com/600x400?text=Weather+Dashboard',
    githubUrl: 'https://github.com/yourusername/weather-dashboard',
    liveUrl: '',
    featured: false,
    order: 3,
  },
];

const sampleSkills = [
  { name: 'JavaScript', category: 'Frontend', proficiency: 90 },
  { name: 'React.js', category: 'Frontend', proficiency: 85 },
  { name: 'HTML5 & CSS3', category: 'Frontend', proficiency: 95 },
  { name: 'Node.js', category: 'Backend', proficiency: 85 },
  { name: 'Express.js', category: 'Backend', proficiency: 85 },
  { name: 'Python', category: 'Backend', proficiency: 70 },
  { name: 'MongoDB', category: 'Database', proficiency: 80 },
  { name: 'MySQL', category: 'Database', proficiency: 75 },
  { name: 'PostgreSQL', category: 'Database', proficiency: 70 },
  { name: 'Git & GitHub', category: 'Tools', proficiency: 90 },
  { name: 'Docker', category: 'Tools', proficiency: 60 },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    await Project.deleteMany({});
    await Skill.deleteMany({});

    await Project.insertMany(sampleProjects);
    await Skill.insertMany(sampleSkills);

    console.log('Sample projects and skills inserted successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err.message);
    process.exit(1);
  }
}

seed();
