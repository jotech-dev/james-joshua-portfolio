
import {
  ArrowUpRight,
  GitBranch,
  Layers3,
  ShieldCheck,
  Database,
  Users,
  ClipboardList,
  Code2,
} from 'lucide-react';

import './Orbit.css';

const technologies = [
  'React',
  'TypeScript',
  'Node.js',
  'Express.js',
  'PostgreSQL',
  'Prisma ORM',
  'JWT',
];

const foundations = [
  {
    icon: ShieldCheck,
    title: 'Authentication & Security',
    description:
      'User registration, login, password hashing, JWT authentication and protected application routes.',
  },
  {
    icon: Users,
    title: 'Workspace Management',
    description:
      'Workspace foundations, membership management, invitations and role-based access control.',
  },
  {
    icon: Database,
    title: 'Database Architecture',
    description:
      'Relational data modelling and PostgreSQL integration using Prisma ORM.',
  },
  {
    icon: ClipboardList,
    title: 'Audit Logging',
    description:
      'Recording important workspace activities to support accountability and activity tracking.',
  },
];

function Orbit() {
  return (
    <section className="orbit section" id="orbit">
      <div className="container">
        <div className="orbit-heading">
          <span className="section-label">
            03 — FLAGSHIP PROJECT
          </span>

          <div className="orbit-heading-content">
            <div>
              <h2 className="section-heading">
                Engineering a platform
                <br />
                <span>with purpose.</span>
              </h2>
            </div>

            <p className="orbit-heading-description">
              A deeper look into one of my ongoing engineering
              projects — built to explore the architecture and
              foundations of an integrated business management
              platform.
            </p>
          </div>
        </div>

        <div className="orbit-showcase">
          <div className="orbit-showcase-top">
            <div className="orbit-brand">
              <div className="orbit-brand-mark">
                <Layers3 size={27} />
              </div>

              <div>
                <span className="orbit-brand-name">ORBIT</span>
                <span className="orbit-brand-caption">
                  BUSINESS MANAGEMENT PLATFORM
                </span>
              </div>
            </div>

            <span className="orbit-status">
              <span className="orbit-status-dot" />
              In Development
            </span>
          </div>

          <div className="orbit-showcase-main">
            <div className="orbit-showcase-copy">
              <span className="orbit-eyebrow">
                AN ENGINEERING PROJECT
              </span>

              <h3>
                One connected foundation
                <br />
                for business operations.
              </h3>

              <p>
                ORBIT is an integrated business management platform
                designed to bring essential business operations into
                a connected digital environment.
              </p>

              <a
                href="https://github.com/jotech-dev/ORBIT"
                target="_blank"
                rel="noopener noreferrer"
                className="orbit-repo-link"
              >
                <GitBranch size={18} />
                Explore repository
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="orbit-visual" aria-label="ORBIT project concept illustration">
              <div className="orbit-visual-glow" />

              <div className="orbit-ring orbit-ring-one" />
              <div className="orbit-ring orbit-ring-two" />
              <div className="orbit-ring orbit-ring-three" />

              <div className="orbit-core">
                <Layers3 size={37} />
                <span>ORBIT</span>
              </div>

              <div className="orbit-node orbit-node-one">
                <Users size={17} />
              </div>

              <div className="orbit-node orbit-node-two">
                <Database size={17} />
              </div>

              <div className="orbit-node orbit-node-three">
                <ShieldCheck size={17} />
              </div>
            </div>
          </div>

          <div className="orbit-showcase-footer">
            <div>
              <span>PROJECT TYPE</span>
              <strong>Business Management Software</strong>
            </div>

            <div>
              <span>MY ROLE</span>
              <strong>Software Developer</strong>
            </div>

            <div>
              <span>DEVELOPMENT</span>
              <strong>Ongoing</strong>
            </div>
          </div>
        </div>

        <div className="orbit-overview">
          <div className="orbit-overview-copy">
            <span className="section-label">
              THE PROJECT
            </span>

            <h3>Building beyond the interface.</h3>

            <p>
              ORBIT is an opportunity to explore the engineering
              behind a more comprehensive software product. The
              project involves designing application foundations,
              connecting frontend and backend systems, structuring
              relational data and implementing secure access to
              workspaces and their resources.
            </p>

            <p>
              Rather than focusing only on the user interface,
              the development process considers how the different
              parts of a business application work together.
            </p>
          </div>

          <div className="orbit-tech-panel">
            <div className="orbit-panel-heading">
              <Code2 size={19} />
              <h3>Technology stack</h3>
            </div>

            <p>
              Technologies currently used across the project.
            </p>

            <div className="orbit-tech-list">
              {technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="orbit-foundations">
          <div className="orbit-subheading">
            <span className="section-label">
              ENGINEERING FOUNDATIONS
            </span>

            <h3>What has been implemented.</h3>

            <p>
              The current development work has established several
              important parts of the platform.
            </p>
          </div>

          <div className="orbit-foundations-grid">
            {foundations.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  className="orbit-foundation-card"
                  key={item.title}
                >
                  <div className="orbit-foundation-top">
                    <div className="orbit-foundation-icon">
                      <Icon size={21} />
                    </div>

                    <span>0{index + 1}</span>
                  </div>

                  <h4>{item.title}</h4>

                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="orbit-bottom-note">
          <div className="orbit-bottom-icon">
            <Layers3 size={22} />
          </div>

          <div>
            <span>WHERE THE PROJECT STANDS</span>

            <p>
              ORBIT is actively being developed. Its core
              application foundations are in place, while the
              broader product and business workflows remain
              under development.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Orbit;
