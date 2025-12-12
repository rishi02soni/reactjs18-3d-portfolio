import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services: TService[] = [
  {
    title: "Data Structures & Algorithms",
    icon: web,
  },
  {
    title: "System Design & Architecture",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Cloud & AI Engineering",
    icon: creator,
  },
];

const technologies: TTechnology[] = [

    {
    name: "Java",
    icon: redux,
  },
  
  {
    name: "Python",
    icon: tailwind,
  },
   {
    name: "Python",
    icon: threejs,
  },
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },

  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
 
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences: TExperience[] = [
  {
    title: "BETA Student Ambassador",
    companyName: "Microsoft",
    icon: starbucks,
    iconBg: "#383E56",
    date: "April 2025 - Present",
    points: [
      "Representing Microsoft at campus events and promoting Azure, GitHub, and other Microsoft technologies to student communities.",
"Organizing workshops, hackathons, and technical sessions to help students learn cloud, AI, and modern development tools.",
"Guiding and mentoring peers on using Azure, GitHub, and Microsoft Developer tools effectively.",
"Collaborating with other ambassadors and Microsoft teams to build community-focused technical initiatives.",


    ],
  },
  {
    title: "Founder",
    companyName: "The Coding Planet",
    icon: tesla,
    iconBg: "#E6DEDD",
    date: "November 2024 - Present",
    points: [
     "Leading and managing TCP as the founder, organizing impactful technical sessions and bootcamps on DSA, Web Development, and emerging technologies.",
"Collaborating with mentors, speakers, and team members to deliver high-quality learning experiences for students and aspiring developers.",
"Designing structured learning paths and workshops that help students build strong foundations in programming and modern development skills.",
"Driving community engagement through events, hands-on sessions, and interactive problem-solving activities.",


    ],
  },
  {
    title: "Tech Mentor",
    companyName: "Unstop",
    icon: shopify,
    iconBg: "#383E56",
    date: "May - Present",
    points: [
    "Mentoring students and early-career developers on coding fundamentals, DSA, web development, and industry-ready skills.",
"Guiding participants during competitions, hackathons, and learning challenges hosted on Unstop, ensuring they progress effectively.",
"Providing structured feedback on projects, code quality, and problem-solving approaches to help learners improve.",
"Delivering sessions, doubt-clearing meetings, and personalized support to enhance students’ technical confidence.",
    ],
  },
  {
    title: "Mentor",
    companyName: "GirlsScript Summer of Code",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "August 2025 - Present",
    points: [
     "Mentoring open-source contributors by guiding them through project setup, issue resolution, and best coding practices during GSSoC.",
"Collaborating with project maintainers and participants to help build high-quality features and resolve technical challenges.",
"Reviewing pull requests, ensuring code quality, and providing constructive feedback to help contributors improve their skills.",
"Supporting beginners in understanding Git, GitHub, and open-source workflows while fostering an inclusive learning environment.",
    ],
  },
];

const testimonials: TTestimonial[] = [
  {
    testimonial:
      "Rishi quickly understands complex concepts and executes them with precision. His dedication, consistency, and clarity of thought make him exceptionally fit for high-impact SDE roles and future innovation.",
    name: "Dr. Huma Khan",
    designation: "Deputy Dean, Co-HOD(CSE), Faculty Incharge",
    company: "RCET Bhilai",
    image: "https://media.licdn.com/dms/image/v2/D4D03AQGfV-jPcOAUGQ/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1663942365320?e=2147483647&v=beta&t=s-OO2AXPeOI78JTKuVgvpebXPAyw9bHXb22xKohSbO4",
  },
  {
    testimonial:
      "Rishi is one of the most reliable and collaborative individuals I’ve worked with in Microsoft programs. His structured approach and enthusiasm always elevate every project he contributes to.",
    name: "Sayan Karmakar",
    designation: "Gold Student Ambassador, Azure Intern",
    company: "Microsoft",
    image: "https://media.licdn.com/dms/image/v2/D4D03AQEN3frb6aW15w/profile-displayphoto-scale_200_200/B4DZpojXnUGQAY-/0/1762690695469?e=2147483647&v=beta&t=eASWI2wqQYmdtdAqx7nSE50OJy_o3_3L9SOG63m7yxo",
    


  },
  {
    testimonial:
      "Rishi Bhaiya has guided me through DSA, projects, and career decisions over the past two years. His mentorship, support, and clarity of teaching have genuinely accelerated my growth as a developer.",
    name: "Vineet Dubey",
    designation: "Aspiring SDE, Full Stack & App Developer",
    company: "Freelance",
    image: "https://media.licdn.com/dms/image/v2/D5603AQFNdotxHy0JZw/profile-displayphoto-scale_200_200/B56Zky6iC3KEAY-/0/1757495834606?e=2147483647&v=beta&t=GxB-0RAl3b4dTMLKh3-Av8tdFO-2W82zTCuhT-L6lcw",
  },
];

const projects: TProject[] = [
  {
    name: "CodeCopilot",
    description:
      "An AI-powered RAG-based developer assistant that delivers precise, context-aware code suggestions using Azure AI Foundry",
    tags: [
      {
        name: "Azure AI Foundry",
        color: "blue-text-gradient",
      },
      {
        name: "Node.js + Express",
        color: "green-text-gradient",
      },
      {
        name: "React.js",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    sourceCodeLink: "https://github.com/rishi02soni",
  },
  {
    name: "CollabSync",
    description:
      "An AI-powered Azure-based collaboration platform offering real-time chat, task management, and smart productivity suggestions.",
    tags: [
      {
        name: "Microsoft Azure Cloud",
        color: "blue-text-gradient",
      },
      {
        name: "Node.js + Express",
        color: "green-text-gradient",
      },
      {
        name: "React.js",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    sourceCodeLink: "https://github.com/rishi02soni",
  },
  {
    name: "AutoDeployPro",
    description:
      "AutoDeployPro automates build, test, and deployment on Azure using CI/CD, containers, and IaC.",
    tags: [
      {
        name: "Azure DevOps + GitHub Actions",
        color: "blue-text-gradient",
      },
      {
        name: "Docker + Kubernetes (AKS)",
        color: "green-text-gradient",
      },
      {
        name: "Terraform (IaC)",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    sourceCodeLink: "https://github.com/rishisoni02",
  },
];

export { services, technologies, experiences, testimonials, projects };
