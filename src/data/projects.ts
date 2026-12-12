
export interface Project {
  title: string;
  description: string;
  category: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    title: "QR-Based Restaurant Management System",
    category: "Web Application",
    description:
      "A restaurant management solution featuring QR-based ordering, order management and manual payment verification.",
    technologies: [
      "PHP",
      "JavaScript",
      "HTML",
      "CSS",
      "Database",
    ],
  },
  {
    title: "Smart Garbage Monitoring System",
    category: "IoT & Web Application",
    description:
      "A waste management system with admin and user panels, image-based bin reporting and sensor-based monitoring.",
    technologies: [
      "PHP",
      "JavaScript",
      "HTML",
      "CSS",
      "IoT",
    ],
  },
  {
    title: "Room Rental Finder",
    category: "Property Platform",
    description:
      "A rental platform concept focused on connecting landlords and tenants through property listings, location discovery and user verification.",
    technologies: [
      "Flutter",
      "Django",
      "REST API",
      "PostgreSQL",
    ],
  },
];
