
import {
  ArrowUpRight,
  ExternalLink,
  ShoppingBag,
  Shirt,
} from 'lucide-react';

import './Projects.css';

const projects = [
  {
    number: '01',
    name: 'NEXORA MART',
    category: 'E-COMMERCE PLATFORM',
    description:
      'An online supermarket experience designed to make browsing and shopping for everyday products simple and convenient.',
    features: [
      'Product listings and categories',
      'Shopping cart functionality',
      'Responsive interface',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    status: 'Live Project',
    statusType: 'live',
    website: 'https://jotech-dev.github.io/nexora-mart/',
    icon: ShoppingBag,
    visualClass: 'nexora-visual',
    visualLabel: 'NEXORA',
    visualSubtitle: 'YOUR EVERYDAY SHOPPING EXPERIENCE',
  },
  {
    number: '02',
    name: 'VELORA',
    category: 'FASHION E-COMMERCE',
    description:
      'A fashion e-commerce concept focused on presenting clothing collections through a clean, modern and responsive shopping experience.',
    features: [
      'Fashion product catalogue',
      'Collection-focused presentation',
      'Responsive interface',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    status: 'In Development',
    statusType: 'development',
    website: 'https://jotech-dev.github.io/velora-fashion-website/',
    icon: Shirt,
    visualClass: 'velora-visual',
    visualLabel: 'VELORA',
    visualSubtitle: 'STYLE IN EVERY DETAIL',
  },
];

function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="projects-heading">
          <span className="section-label">
            04 — SELECTED PROJECTS
          </span>

          <div className="projects-heading-content">
            <h2 className="section-heading">
              Ideas turned into
              <br />
              <span>digital experiences.</span>
            </h2>

            <p>
              A selection of personal projects where I explore
              web development, interface design and practical
              software building.
            </p>
          </div>
        </div>

        <div className="projects-list">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article
                className="project-card"
                key={project.name}
              >
                <div className={`project-visual ${project.visualClass}`}>
                  <div className="project-visual-top">
                    <span>{project.visualLabel}</span>
                    <Icon size={23} />
                  </div>

                  <div className="project-visual-center">
                    <span>{project.visualSubtitle}</span>
                    <div className="project-visual-line" />
                    <strong>{project.name}</strong>
                  </div>

                  <span className="project-visual-number">
                    PROJECT / {project.number}
                  </span>
                </div>

                <div className="project-content">
                  <div className="project-content-top">
                    <span className="project-category">
                      {project.category}
                    </span>

                    <span
                      className={`project-status ${project.statusType}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3>{project.name}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-features">
                    {project.features.map((feature) => (
                      <div key={feature}>
                        <span className="feature-check">✓</span>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-visit-link"
                  >
                    Visit live project
                    <ExternalLink size={16} />
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="projects-footer">
          <p>
            Every project is an opportunity to learn,
            experiment and become a better engineer.
          </p>

          <a
            href="https://github.com/jotech-dev"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore more on GitHub
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
