const services = [
  {
    number: "01",
    title: "Web Application Development",
    description:
      "Building fast, responsive web apps from scratch—focusing on clean layouts, real usability, and maintainable code that works across every screen size.",
    technologies: ["Next.js", "React", "JavaScript", "Django"],
  },
  {
    number: "02",
    title: "Mobile Application Development",
    description:
      "Developing Android and iOS apps with smooth interfaces, reliable API connections, and state management that stays responsive under real user load.",
    technologies: ["Flutter", "Dart", "Firebase", "Supabase"],
  },
  {
    number: "03",
    title: "Backend & API Development",
    description:
      "Designing database schemas, authentication flows, and REST APIs that keep web and mobile apps secure, fast, and easy to scale.",
    technologies: ["Python", "Django", "FastAPI", "PostgreSQL"],
  },
  {
    number: "04",
    title: "Quality Assurance & Testing",
    description:
      "Testing API endpoints, checking edge cases, and catching UI or logic bugs early so features hold up reliably before users ever see them.",
    technologies: [
      "Manual Testing",
      "Postman",
      "API Validation",
      "Bug Reporting",
    ],
  },
];

export default function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-heading">
        <p className="eyebrow">01 — WHAT I DO</p>
        <h2>How I solve problems and build software.</h2>
        <p>
          From designing the database to testing the final screen, I focus on
          writing clean code and shipping apps that actually work in daily use.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <span className="service-number">{service.number}</span>

            <h3>{service.title}</h3>

            <p className="service-description">{service.description}</p>

            <div className="service-technologies">
              {service.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
