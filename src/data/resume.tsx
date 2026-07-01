import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";


export const DATA = {
  name: "Jay Somvanshi",
  initials: "Pro",
  url: "https://www.prathamesh-kothalkar.vercel.app",
  location: "Pune, India",
  locationLink: "https://www.google.com/maps/place/pune",
  description:
    "Software Developer | Full Stack Engineer | Student ",
  summary:"I’m a Final Year ECE Engineering student at SPPU with practical experience in full-stack and backend development. As a Software Developer Intern at TechSonix Solutions, I contributed to building scalable e-commerce solutions using React, Next.js, Node.js, and MongoDB. I’ve developed and deployed several real-world applications and solved 300+ DSA problems, demonstrating strong problem-solving skills and algorithmic thinking. I’m passionate about system design, distributed systems, and building efficient, user-centric products. Currently, I’m exploring Distributed Systems and cloud-native development, with a long-term goal of joining a high-impact engineering team , where innovation, scale, and learning never stop.",
  avatarUrl: "/profile.png",
  skills: [
    "Java",
    "JavaScript",
    "C++",
    "TypeScript",
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySQL",
    "PostgreSQL",
    "Tailwind CSS",
    "Material UI",
    "Git",
    "Docker",
    "Android",
    "Redis"
  ],
  codingProfiles:[
    {
      name: "LeetCode",
      url: "https://leetcode.com/u/jay_somvanshi/",
      icon: Icons.globe,
      badges: [
        {
          title: "300+ problems solved",
          variant: "secondary",
        },
      ],
    },
    {
      name: "Codeforces",
      url: "https://codeforces.com/profile/jay_somvanshi",
      icon: Icons.globe,
      badges: [
        {
          title: "100+ problems solved",
          variant: "secondary",
        },
      ],
    },
    {
      name: "GitHub",
      url: "https://github.com/jay-somvanshi",
      icon: Icons.globe,
      badges: [
        {
          title: "Projects and Contributions",
          variant: "secondary",
        },
      ],
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "somvanshijay554@gmail.com",
    tel: "+91 9175859389",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/jay-somvanshi",
        icon: Icons.github,
        navbar: true,
      },
      Resume: {
        name: "Resume",
        url: "https://drive.google.com/file/d/1otjcOfUXfDx7prjuVg5MTB2WdieDKALD/view?usp=drivesdk",
        icon: Icons.googleDrive,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/jay-somvanshi/",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/JAY_SOMVANSHI",
        icon: Icons.x,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:somvanshijay554@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
  work: [
    {
      company: "TechSonix Solutions",
      href: "https://in.linkedin.com/company/techsonix-solutions",
      badges: [],
      location: "Remote",
      title: "SDE Intern",
      logoUrl: "/techsonix_solutions_logo.jpeg",
      start: "Jan 2026",
      end: "Feb 2026",
      description:
        "Contributing to the development of an e-commerce platform. Building frontend pages using React and Tailwind CSS. Developing backend functionalities using Node.js and MongoDB including cart, order, and payment systems. Implemented Razorpay integration and admin panel with dynamic slide management.",
    },   
    {
      company: "NPIT SOLUTIONS",
      badges: [],
      href: "https://www.linkedin.com/company/npit-solutions/",
      location: "Remote",
      title: "Web Developer Trainee",
      logoUrl: "/passion.jpg",
      start: "Jan 2024",
      end: "Mar 2024",
      description:
        "Built  web applications using HTML,CSS,JavaScript and MySQL. Gained experience in MVC architecture and RESTful API development. Worked on several hands-on assignments and completed final assessment with top feedback."
    },
  ],
  education: [
    {
      school: "Savitribai Phule Pune University",
      href: "https://unipune.ac.in",
      degree: "B.E in Electronics and Computer Engineering",
      logoUrl: "./sppu.png",
      start: "2024",
      end: "2027",
    },
    {
      school: "MSBTE - Government Polytechnic Nandurbar",
      href: "https://www.gpnandurbar.ac.in/",
      degree: "Diploma in Computer Engineering",
      logoUrl: "/diploma.jpg",
      start: "2021",
      end: "2024",
    },
  ],
  projects: [
     {
      title: "Smart Household Maintenance & Support Service",
      href: "https://smart-household-maintaince.vercel.app/",
      dates: "May 2025",
      active: true,
     description:
  "Smart Household Maintenance & Support Service is a full-stack web application built using the MERN Stack (MongoDB, Express.js, React.js, and Node.js) to simplify household service management. The platform provides a seamless experience for customers to book home maintenance services while enabling administrators to efficiently manage service requests, users, technicians, and bookings through a centralized dashboard.",
      technologies: [
        "JavaScript",
        "React.js (js)",
        "Node.js (js)",
        "Express.js (js)",
        "MongoDB",
        "Prisma ORM",
        "Redis",
        "Tailwind CSS",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/jay-somvanshi/Smart-Household-Maintaince",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Website",
          href: "https://smart-household-maintaince.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        }
      ],
      image: "/shms.png",
    },
    {
      title: "Sports Equip-HUB",
      href: "https://sportsequip-hub.vercel.app/",
      dates: "June 2026",
      active: true,
     description:"SportsEquip Hub is a full-stack sports equipment management platform designed to streamline the tracking, allocation, and maintenance of sports inventory. It enables administrators to manage equipment, monitor availability, record issue and return transactions, and maintain organized inventory records through an intuitive interface. Built with the MERN stack, the application offers a responsive design, secure data handling, and efficient resource management for schools, colleges, and sports organizations..",
     technologies: [
      "TypeScript",
        "Next.js (ts)",
        "Node.js (ts)",
        "Express.js (ts)",
        "MongoDB",
        "Prisma ORM",
        "Redis",
        "Tailwind CSS",
      ],
      links: [
        {
          type: "GitHub",
          href: "hhttps://github.com/jay-somvanshi/SportsEquipHub",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Website",
          href: "https://sportsequip-hub.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        }
      ],
      image: "/distributed-file-system-diagram.png",
    },
    {
      title: "Lesson-Craft",
      href: "https://lesson-craft.vercel.app/",
      dates: "Apr 2025 - May 2025",
      active: true,
      description:
        "LessonCraft is a modern AI-powered learning platform designed to simplify and enhance the educational experience for both students and educators. The application enables users to create, organize, and manage study materials while leveraging AI to generate quizzes, summaries, flashcards, and personalized learning content. With an intuitive and responsive interface, LessonCraft streamlines content creation, making learning more interactive and efficient. The platform incorporates secure user authentication, role-based access, and cloud-based data management to ensure a seamless and reliable user experience. Built using modern web technologies, LessonCraft focuses on improving productivity, knowledge retention, and accessibility through intelligent automation, helping users save time while creating high-quality educational resources.",
      technologies: [
        "Next.js",
        "Node.js",
        "MongoDB",
        "Tailwind CSS",
        "Mongoose",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/jay-somvanshi/LessonCraft",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Website",
          href: "https://lesson-craft-teach.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        }
      ],
      image: "/Student.png",
    },
  ],
  hackathons: [

    {
      title: "Intra-College Hackathon 2024",
      dates: "March 2024",
      location: "Pune, Maharashtra",
      description:
        "Built a utility app with my teammate as part of a 2-member team. I handled the complete backend and system design, including notifications and database integration.",
      image: "",
      mlh: "",
      links: [],
    },
  ],
} as const;
