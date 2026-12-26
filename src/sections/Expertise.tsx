
import {
  Code2,
  Monitor,
  Server,
  Database,
  Wrench,
  Terminal,
} from 'lucide-react';
import './Expertise.css';

const expertiseAreas = [
  {
    icon: Code2,
    title: 'Software Development',
    description:
      'Developing practical software solutions, understanding application architecture and translating ideas into functional products.',
    technologies: ['JavaScript', 'TypeScript', 'React'],
  },
  {
    icon: Monitor,
    title: 'Frontend Development',
    description:
      'Building responsive and user-focused web interfaces with attention to usability, structure and visual consistency.',
    technologies: ['HTML', 'CSS', 'React', 'Responsive Design'],
  },
  {
    icon: Server,
    title: 'Backend Development',
    description:
      'Working with server-side application logic, REST APIs, authentication and application architecture.',
    technologies: ['Node.js', 'Express.js', 'REST APIs', 'JWT'],
  },
  {
    icon: Database,
    title: 'Database Management',
    description:
      'Working with relational databases, data modelling and database integration in application development.',
    technologies: ['PostgreSQL', 'Prisma ORM', 'SQL'],
  },
  {
    icon: Wrench,
    title: 'Technical Support & Operations',
    description:
      'Troubleshooting computer hardware, configuring software and supporting reliable technical operations.',
    technologies: [
      'Hardware Troubleshooting',
      'Software Configuration',
      'System Maintenance',
    ],
  },
  {
    icon: Terminal,
    title: 'Tools & Development Environment',
    description:
      'Using modern development tools and version control to build, test and maintain software projects.',
    technologies: ['Git', 'GitHub', 'VS Code', 'npm'],
  },
];

function Expertise() {
  return (
    <section className="expertise section" id="expertise">
      <div className="container">
        <div className="expertise-header">
          <div>
            <span className="section-label">02 — TECHNICAL EXPERTISE</span>
            <h2 className="section-heading">
              Skills built through
              <br />
              <span>practice and exploration.</span>
            </h2>
          </div>

          <p className="expertise-intro">
            My technical interests span software engineering, web
            development and practical technology operations. I continue
            to strengthen these skills through hands-on projects and
            consistent learning.
          </p>
        </div>

        <div className="expertise-grid">
          {expertiseAreas.map((area, index) => {
            const Icon = area.icon;

            return (
              <article className="expertise-card" key={area.title}>
                <div className="expertise-card-top">
                  <div className="expertise-icon">
                    <Icon size={23} />
                  </div>
                  <span className="expertise-number">
                    0{index + 1}
                  </span>
                </div>

                <h3>{area.title}</h3>
                <p className="expertise-card-description">
                  {area.description}
                </p>

                <div className="technology-list">
                  {area.technologies.map((technology) => (
                    <span className="technology-tag" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="expertise-note">
          <span className="expertise-note-indicator" />
          <p>
            My approach to engineering is continuous improvement:
            learn the fundamentals, build practical solutions and
            keep refining the process.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Expertise;
