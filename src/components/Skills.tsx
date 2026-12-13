// const skillGroups = [
//   {
//     title: "Frontend & Mobile Development",
//     description: "Building responsive interfaces and mobile applications.",
//     skills: [
//       "JavaScript",
//       "TypeScript",
//       "React",
//       "Next.js",
//       "Flutter",
//       "Dart",
//       "HTML",
//       "CSS",
//       "Tailwind CSS",
//     ],
//   },
//   {
//     title: "Backend Development",
//     description:
//       "Developing APIs, server-side applications and business logic.",
//     skills: ["Python", "Django", "FastAPI", "REST APIs"],
//   },
//   {
//     title: "Database & Cloud",
//     description: "Working with data storage and backend services.",
//     skills: ["PostgreSQL", "Firebase", "Supabase"],
//   },
// ];

// export default function Skills() {
//   return (
//     <section className="skills-section" id="skills">
//       <div className="skills-heading">
//         <p className="eyebrow">01 — TECHNICAL EXPERTISE</p>
//         <h2>Technologies I work with.</h2>
//         <p>
//           Tools and technologies I use to build applications, develop backend
//           systems and solve practical problems.
//         </p>
//       </div>

//       <div className="skill-groups">
//         {skillGroups.map((group) => (
//           <article className="skill-group" key={group.title}>
//             <h3>{group.title}</h3>
//             <p>{group.description}</p>

//             <div className="skill-tags">
//               {group.skills.map((skill) => (
//                 <span key={skill}>{skill}</span>
//               ))}
//             </div>
//           </article>
//         ))}
//       </div>
//     </section>
//   );
// }
