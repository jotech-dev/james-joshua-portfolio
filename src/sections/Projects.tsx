
import {
  ArrowUpRight,
  CalendarDays,
  Layers3,
  Shirt,
  ShoppingBasket,
} from 'lucide-react';

import './Projects.css';

const projects = [
  {
    name: 'ORBIT',
    description:
      'An integrated business management platform bringing essential business operations into one connected workspace.',
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Prisma',
    ],
    status: 'In Development',
    statusType: 'development',
    link: 'https://github.com/jotech-dev/ORBIT',
    linkLabel: 'View Repository',
    icon: Layers3,
    thumbnailClass: 'orbit-thumbnail',
  },
  {
    name: 'BOOKEASY',
    description:
      'An appointment-booking platform helping service businesses manage services, availability and customer bookings.',
    technologies: [
      'React',
      'TypeScript',
      'Express.js',
      'PostgreSQL',
      'Prisma',
    ],
    status: 'In Development',
    statusType: 'development',
    link: 'https://github.com/jotech-dev/BOOKEASY',
    linkLabel: 'View Repository',
    icon: CalendarDays,
    thumbnailClass: 'bookeasy-thumbnail',
  },
  {
    name: 'VELORA',
    description:
      'A fashion e-commerce experience designed to showcase clothing collections and make online shopping simple.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    status: 'In Development',
    statusType: 'development',
    link: 'https://jotech-dev.github.io/velora-fashion-website/',
    linkLabel: 'View Project',
    icon: Shirt,
    thumbnailClass: 'velora-thumbnail',
  },
  {
    name: 'NEXORA MART',
    description:
      'An online supermarket experience for browsing everyday products and shopping through a responsive interface.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    status: 'Live',
    statusType: 'live',
    link: 'https://jotech-dev.github.io/nexora-mart/',
    linkLabel: 'View Project',
    icon: ShoppingBasket,
    thumbnailClass: 'nexora-thumbnail',
  },
];

function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="projects-heading">
          <span className="section-label">
            SELECTED PROJECTS
          </span>

          <div className="projects-heading-content">
            <h2 className="section-heading">
              Ideas brought to
              <br />
              <span>life through technology.</span>
            </h2>

            <p>
              A collection of software projects, experiments
              and digital experiences built through curiosity
              and hands-on engineering.
            </p>
          </div>
        </div>

        <div className="projects-grid">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article className="project-card" key={project.name}>
                <div
                  className={`project-thumbnail ${project.thumbnailClass}`}
                  aria-hidden="true"
                >
                  <div className="thumbnail-decoration thumbnail-decoration-one" />
                  <div className="thumbnail-decoration thumbnail-decoration-two" />

                  <div className="thumbnail-icon">
                    <Icon size={38} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="project-content">
                  <div className="project-content-top">
                    <h3>{project.name}</h3>

                    <span
                      className={`project-status ${project.statusType}`}
                    >
                      <span className="project-status-dot" />
                      {project.status}
                    </span>
                  </div>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-visit-link"
                  >
                    {project.linkLabel}
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="projects-footer">
          <p>
            Always learning, building and exploring what
            technology makes possible.
          </p>

          <a
            href="https://github.com/jotech-dev"
            target="_blank"
            rel="noopener noreferrer"
          >
            More on GitHub
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
