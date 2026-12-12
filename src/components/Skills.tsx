
const skills = [
  "Flutter",
  "Dart",
  "Python",
  "Django",
  "FastAPI",
  "JavaScript",
  "PostgreSQL",
  "Firebase",
  "Supabase",
];

export default function Skills() {
  return (
    <section className="skills-strip" id="skills">
      <p>TECHNOLOGIES I WORK WITH</p>

      <div className="skills-list">
        {skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </section>
  );
}
