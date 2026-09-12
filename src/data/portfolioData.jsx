import React from 'react';
import {
  FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCode, FaServer, FaDatabase, FaMobileAlt, FaLaptopCode, FaLock
} from 'react-icons/fa';
import {
  SiJavascript, SiTailwindcss, SiExpress, SiPostgresql, SiPostman, SiJsonwebtokens
} from 'react-icons/si';
import { MdOutlineBallot } from 'react-icons/md';

export const personalInfo = {
  name: 'Pharmullah Ansari',
  title: 'Full Stack Developer',
  subtitle: 'Software Engineer',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=300&h=300', // Premium default profile avatar
  bio: 'A passionate Full Stack Developer with experience in building responsive web applications, designing efficient database schemas, and writing secure APIs. I enjoy transforming complex problems into elegant, user-friendly digital solutions.',
  careerGoal: 'To leverage my expertise in frontend development, backend systems, and database management to build robust, scalable applications that solve real-world problems and deliver exceptional user experiences.',
  email: 'pharmullahansari2076@gmail.com',
  phone: '+977-9876543210', // Recruiter-friendly public contact info (Nepal placeholder code or customizable)
  location: 'Dehradun, India',
  github: 'https://github.com/Pharmullahansari',
  linkedin: 'https://www.linkedin.com/in/pharmullah-ansari-9114412b4/',
  resume: '/resume.html',
};

export const skills = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', icon: <FaReact className="text-sky-400" /> },
      { name: 'JavaScript', icon: <SiJavascript className="text-yellow-400" /> },
      { name: 'HTML5', icon: <FaHtml5 className="text-orange-500" /> },
      { name: 'CSS3', icon: <FaCss3Alt className="text-blue-500" /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-cyan-400" /> },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', icon: <FaNodeJs className="text-green-500" /> },
      { name: 'Express', icon: <SiExpress className="text-gray-400" /> },
      { name: 'REST API', icon: <FaCode className="text-teal-400" /> },
      { name: 'JWT Authentication', icon: <SiJsonwebtokens className="text-purple-400" /> },
      { name: 'RBAC Security', icon: <FaLock className="text-rose-400" /> },
    ],
  },
  {
    category: 'Database',
    items: [
      { name: 'PostgreSQL', icon: <SiPostgresql className="text-blue-400" /> },
      { name: 'SQL Server', icon: <FaDatabase className="text-red-500" /> },
    ],
  },
  {
    category: 'Tools & Others',
    items: [
      { name: 'Git', icon: <FaGitAlt className="text-orange-600" /> },
      { name: 'GitHub', icon: <FaGithub className="text-gray-200" /> },
      { name: 'VS Code', icon: <FaLaptopCode className="text-blue-500" /> },
      { name: 'Postman', icon: <SiPostman className="text-orange-500" /> },
    ],
  },
];

export const projects = [
  {
    id: 'employee-mgt-system',
    title: 'Employee Management System',
    description: 'A secure, enterprise-ready administration portal for managing organizational structures, tracking attendance, calculating payroll, and handling leave requests. Built with role-based access control (RBAC) and real-time dashboard statistics.',
    techStack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'RBAC'],
    image: '/src/assets/projects/employee_mgt.jpg',
    github: 'https://github.com',
    liveDemo: 'https://example.com',
    featured: true,
  },
  {
    id: 'times-nepal',
    title: 'The Times Nepal News Portal',
    description: 'A dynamic news portal that features content classification, dynamic categorization, article search, and subscription services. Designed with mobile-first responsiveness to deliver news quickly and cleanly.',
    techStack: ['React', 'CSS', 'Node.js', 'PostgreSQL', 'REST API'],
    image: '/src/assets/projects/times_nepal.jpg',
    github: 'https://github.com',
    liveDemo: 'https://example.com',
    featured: true,
  },
  {
    id: 'rental-house-mgt',
    title: 'Rental House Management & Listing',
    description: 'An interactive rental listing platform that allows landlords to list properties and tenants to search, filter by location or price, and make booking inquiries. Integrates a rich dashboard for property tracking.',
    techStack: ['React', 'Tailwind CSS', 'Node.js', 'SQL Server'],
    image: '/src/assets/projects/rental_house.jpg',
    github: 'https://github.com',
    liveDemo: 'https://ansarirental-frontend.vercel.app/',
    featured: true,
  },
  {
    id: 'pmu-e-dpr',
    title: 'PMU e-DPR (Daily Progress Report)',
    description: 'An electronic reporting application designed for Project Management Units to log construction work, submit daily photo logs, manage tasks, report bottlenecks, and compile project reports with automated PDF generation.',
    techStack: ['React', 'Tailwind CSS', 'Express', 'SQL Server', 'REST API'],
    image: '/src/assets/projects/pmu_edpr.jpg',
    github: 'https://github.com',
    liveDemo: 'https://example.com',
    featured: true,
  },
  {
    id: 'ecommerce-project',
    title: 'E-commerce Project',
    description: 'A complete online shopping storefront with category browsing, sorting, shopping cart functionality, secure checkout simulations, dynamic stock monitoring, and downloadable receipt invoices.',
    techStack: ['React', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'JWT'],
    image: '/src/assets/projects/ecommerce.jpg',
    github: 'https://github.com',
    liveDemo: 'https://example.com',
    featured: false,
  },
  {
    id: 'react-native-app',
    title: 'React Native Mobile App',
    description: 'A cross-platform mobile application providing push notifications, offline syncing, and interactive map displays. Designed to offer a highly native feel on both iOS and Android.',
    techStack: ['React Native', 'JavaScript', 'JWT', 'REST API'],
    image: '/src/assets/projects/mobile_app.jpg',
    github: 'https://github.com',
    liveDemo: 'https://example.com',
    featured: false,
  },
];

export const experience = [
  {
    role: 'Software Developer (Full Time)',
    company: 'NRS Solutions I.T. And Peripherals Pvt. Ltd.',
    period: 'April 2026 - Present',
    description: 'Building and maintaining enterprise full-stack software products. Designing database architectures and structuring robust security permissions and APIs.',
  },
  {
    role: 'Software Developer Intern',
    company: 'NRS Solutions I.T. And Peripherals Pvt. Ltd.',
    period: 'Jan 2026 - April 2026',
    description: 'Assisted in front-end UI layouts in React, query optimization, and REST API development workflows.',
  },
  {
    role: 'Full Stack Developer (Freelance)',
    company: 'Independent Contractor',
    period: '2025 - Present',
    description: 'Designing custom web systems, architecting database models in PostgreSQL, and implementing secure user authentication frameworks for regional clients.',
  },
];

export const education = [
  {
    degree: 'Bachelor of Technology (BTech) in Computer Science and Engineering',
    university: 'DIT University, Uttarakhand, India',
    year: '2022-2026',
  },
  {
    degree: '12th Grade (High School)',
    university: 'National Infotech College, Parsa, Nepal',
    year: '2020 - 2021',
  },
  {
    degree: '10th Grade (Secondary School)',
    university: 'Shree Nepal National Higher Secondary School,Parsa,Nepal',
    year: ' 2019',
  },
];

export const services = [
  {
    title: 'Web Development',
    description: 'Building modern, high-performance, and fully responsive websites tailored to specific product requirements.',
    icon: <FaLaptopCode />,
  },
  {
    title: 'React Development',
    description: 'Developing reusable React components, state management workflows, and engaging user interfaces with sleek animations.',
    icon: <FaReact />,
  },
  {
    title: 'Backend/API Development',
    description: 'Creating robust REST APIs, incorporating JWT authentication, and establishing role-based access control (RBAC).',
    icon: <FaServer />,
  },
  {
    title: 'Database Design',
    description: 'Designing efficient database schemas, structuring queries, and writing stored procedures in PostgreSQL and SQL Server.',
    icon: <FaDatabase />,
  },
];

export const socialLinks = [
  { name: 'GitHub', url: personalInfo.github, icon: <FaGithub /> },
  { name: 'LinkedIn', url: personalInfo.linkedin, icon: <FaLinkedin /> },
  { name: 'Email', url: `mailto:${personalInfo.email}`, icon: <FaEnvelope /> },
];
