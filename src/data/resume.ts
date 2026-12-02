export const personal = {
  name: "Ashim Nepal",
  initials: "AN",
  roles: [
    "IT Support Specialist",
    "Help Desk Technician L2",
    "Full-Stack Developer",
    "Systems Troubleshooter",
  ],
  location: "Milton, Ontario, Canada",
  phone: "905-462-0948",
  email: "ashimnepal99@gmail.com",
  linkedin: "https://www.linkedin.com/in/ashim-n-678013137/",
  github: "https://github.com/ashimnepal",
  resumeUrl: "/AshimNepal-Resume.pdf",
  summary:
    "IT Support Specialist with 2+ years of experience supporting enterprise users across Windows workstations, hardware, software, network connectivity, and Microsoft 365 environments. Hands-on experience administering Active Directory, managing user access and permissions, deploying and imaging devices, troubleshooting VPN connectivity, and supporting end-user hardware and peripherals. Proven ability to diagnose technical issues, restore business-critical systems, document resolutions, and coordinate escalations while minimizing operational downtime.",
  highlight:
    "Independently restored 50+ warehouse workstations during the 2024 CrowdStrike outage within 8 hours.",
};

export const stats = [
  { label: "Years of IT Experience", value: 2, suffix: "+" },
  { label: "Workstations Restored (CrowdStrike, 8 hrs)", value: 50, suffix: "+" },
  { label: "Certifications Earned", value: 5, suffix: "" },
  { label: "Core Tech Stacks", value: 3, suffix: "" },
];

export type SkillCategory = {
  title: string;
  description: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Enterprise IT Support",
    description:
      "Windows workstation troubleshooting, hardware, deployment & imaging",
    skills: [
      "Windows 10/11",
      "Desktop & Laptop Hardware",
      "Printers & Scanners",
      "Software Installation",
      "Device Deployment",
      "Macrium Reflect Imaging",
    ],
  },
  {
    title: "Identity & Endpoint Management",
    description: "Directory services, provisioning & device management",
    skills: [
      "Active Directory",
      "User Provisioning",
      "Group Policy",
      "Microsoft Intune",
      "Microsoft 365 Admin",
      "Device Management",
    ],
  },
  {
    title: "Microsoft Environment",
    description: "Collaboration & messaging administration",
    skills: [
      "Microsoft Office 365",
      "Exchange Administration",
      "Outlook",
      "Teams",
      "SharePoint",
      "OneDrive",
    ],
  },
  {
    title: "Network & Remote Support",
    description: "Connectivity, remote access & infrastructure",
    skills: [
      "VPN Troubleshooting",
      "TCP/IP & DNS",
      "QNAP NAS Systems",
      "TeamViewer",
      "Microsoft Quick Assist",
      "Network & Local Printers",
    ],
  },
  {
    title: "IT Service Management",
    description: "Process, documentation & escalation",
    skills: [
      "Incident Management",
      "Ticket Prioritization",
      "SLA Awareness",
      "Escalation Management",
      "Root-Cause Investigation",
      "Technical Documentation",
    ],
  },
  {
    title: "Full-Stack Development",
    description: "Web development frameworks & languages",
    skills: [
      "JavaScript / MERN Stack",
      "Python & Django",
      "React / Next.js",
      "Node.js & Express",
      "SQL / MySQL / MongoDB",
      "Bootstrap & Tailwind CSS",
    ],
  },
];

export type ExperienceItem = {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "IT Support Specialist L2",
    company: "Aries Imaging and Helphelp.ca",
    location: "Georgetown, Ontario, Canada",
    period: "Sep 2025 – Present",
    bullets: [
      "Administer Active Directory, managing user accounts, access permissions, password resets, account unlocks, and authentication issues.",
      "Troubleshoot Windows workstations, hardware, software, and network connectivity issues, resolving incidents and escalating complex problems when necessary.",
      "Manage Microsoft 365 administration including user provisioning, licence assignment, email configuration, and account access.",
      "Execute service migration activities from Google Workspace to Microsoft 365, supporting the transition of users, email services, and collaboration tools while maintaining business continuity.",
      "Configure and troubleshoot VPN connections, remote access, and authentication issues to maintain secure and reliable connectivity.",
      "Install, configure, deploy, and maintain end-user computers and IT equipment, including OS setup, system imaging, software installation, and device configuration.",
      "Perform disk imaging, cloning, system migration, and device recovery using Macrium Reflect to support deployment and hardware replacement.",
      "Administer and troubleshoot Microsoft Exchange, Outlook, and MailStore email archiving, resolving email access, mailbox configuration, archiving, and synchronization issues.",
      "Install, configure, and troubleshoot network and local printers and scanners, resolving connectivity, driver, configuration, scanning, and printing issues.",
      "Support QNAP network-attached storage (NAS) systems, including device configuration, storage management, maintenance, and troubleshooting.",
      "Work with snapshot technologies to support point-in-time data recovery and protection against accidental changes or deletion.",
      "Maintain IT asset inventories, hardware replacement records, equipment decommissioning documentation, and technical support records.",
      "Provide remote technical support using TeamViewer and Microsoft Quick Assist, documenting incidents, troubleshooting steps, and resolutions.",
    ],
  },
  {
    role: "Jr. IT Support Specialist",
    company: "Fresenius Kabi (Calea)",
    location: "Mississauga, Ontario, Canada",
    period: "May 2024 – May 2025",
    bullets: [
      "Served as first point of contact for internal teams, resolving hardware, software, and network-related issues in a ticket-based support environment.",
      "Set up, configured, and maintained desktops, laptops, printers, and other IT equipment.",
      "Supported users with Microsoft Office 365, VPN, and remote access tools.",
      "Documented technical issues and solutions, contributing to internal knowledge-base updates.",
      "Collaborated with the IT department on smooth onboarding/offboarding, including email account setup and permissions.",
      "Maintained IT asset inventory and helped coordinate equipment deployment across departments.",
      "Played a key role during the 2024 CrowdStrike global outage, independently restoring functionality to 50+ warehouse computers within 8 hours, minimizing operational downtime.",
    ],
  },
];

export type EducationItem = {
  degree: string;
  school: string;
  location: string;
  period: string;
  details: string[];
};

export const education: EducationItem[] = [
  {
    degree: "Post-Graduate Certificate in Web Development",
    school: "Conestoga College",
    location: "Milton, Ontario, Canada",
    period: "Jan 2024 – Apr 2025",
    details: [
      "Full-Stack Development: front-end & back-end application development, responsive web design, JavaScript, Node.js, Express, REST APIs.",
      "Programming & Databases: application logic, server-side programming, relational database design, SQL, MySQL, MongoDB.",
      "Web Security & QA: website vulnerabilities, secure client-server communication, software testing, debugging, accessibility.",
      "Development Practices: software design principles, version control, collaborative development, project planning.",
    ],
  },
  {
    degree: "Bachelor of Science in Information Technology — Software Engineering",
    school: "Islington College, affiliated with London Metropolitan University",
    location: "Kathmandu, Nepal",
    period: "Dec 2019 – Dec 2022",
    details: [
      "Software Engineering & Programming: development methodologies, application design, OOP concepts, project development.",
      "Database & Systems Design: relational database management, SQL, data modelling, DFDs and use cases.",
      "Artificial Intelligence: studied AI fundamentals and developed an academic movie recommendation system.",
      "Professional Practice: professional & ethical issues in computing, technical problem-solving, collaborative development.",
    ],
  },
];

export const certifications = [
  {
    title: "Graphics Designing Certificate",
    issuer: "Adobe Creative Suite",
  },
  {
    title: "CCNA Course",
    issuer: "Networking Fundamentals",
  },
  {
    title: "Web Design Certificate",
    issuer: "Bootstrap, Tailwind & Design Frameworks",
  },
  {
    title: "Python & Django Web Development",
    issuer: "Full-Stack Development",
  },
  {
    title: "JavaScript & MERN Stack Development",
    issuer: "Full-Stack Development",
  },
];

export type ProjectItem = {
  title: string;
  description: string;
  tags: string[];
  placeholder: boolean;
  link?: string;
};

export const projects: ProjectItem[] = [
  {
    title: "Movie Recommendation System",
    description:
      "Academic AI project applying recommendation-system concepts to suggest movies based on user preferences. Built during the BSc in Software Engineering program.",
    tags: ["Python", "AI/ML", "Recommendation Systems"],
    placeholder: true,
  },
  {
    title: "This Interactive Portfolio",
    description:
      "A fully custom, animated personal portfolio built with Next.js, TypeScript, Tailwind CSS and Framer Motion — deployed on Vercel.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    placeholder: true,
    link: "https://github.com/ashimnepal",
  },
  {
    title: "CrowdStrike Outage Recovery",
    description:
      "Independently diagnosed and restored 50+ warehouse workstations during the 2024 global CrowdStrike outage within an 8-hour window, minimizing operational downtime.",
    tags: ["Incident Response", "Windows", "Hardware Recovery"],
    placeholder: true,
  },
];

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];
