
import {
  BriefcaseBusiness,
  GraduationCap,
  ArrowUpRight,
} from 'lucide-react';

import './Journey.css';

function Journey() {
  return (
    <section className="journey section" id="experience">
      <div className="container">
        <div className="journey-heading">
          <span className="section-label">
            05 — EXPERIENCE & EDUCATION
          </span>

          <h2 className="section-heading">
            Learning, building
            <br />
            <span>and growing.</span>
          </h2>

          <p>
            My journey combines academic learning, practical
            technical experience and a growing commitment to
            software engineering.
          </p>
        </div>

        <div className="journey-layout">
          {/* Experience */}

          <div className="journey-column">
            <div className="journey-column-heading">
              <div className="journey-heading-icon">
                <BriefcaseBusiness size={21} />
              </div>

              <h3>Professional Experience</h3>
            </div>

            <div className="journey-timeline">
              <div className="journey-timeline-line" />

              <article className="journey-entry">
                <div className="journey-entry-marker" />

                <div className="journey-entry-content">
                  <span className="journey-entry-category">
                    TECHNICAL EXPERIENCE
                  </span>

                  <h4>
                    Software Development & Technical Support
                  </h4>

                  <span className="journey-entry-date">
                    Practical Experience
                  </span>

                  <p>
                    My technical experience covers software
                    development and hands-on technology support.
                    I have worked on building digital products
                    while developing practical skills in computer
                    hardware troubleshooting, software
                    configuration and maintenance.
                  </p>

                  <div className="journey-tags">
                    <span>Software Development</span>
                    <span>Hardware Troubleshooting</span>
                    <span>Software Configuration</span>
                    <span>Technical Operations</span>
                  </div>
                </div>
              </article>

              <article className="journey-entry">
                <div className="journey-entry-marker" />

                <div className="journey-entry-content">
                  <span className="journey-entry-category">
                    PERSONAL ENGINEERING
                  </span>

                  <h4>Independent Software Projects</h4>

                  <span className="journey-entry-date">
                    Ongoing
                  </span>

                  <p>
                    Building personal software projects to
                    strengthen my engineering knowledge,
                    explore application architecture and
                    develop practical problem-solving skills.
                  </p>

                  <div className="journey-tags">
                    <span>ORBIT</span>
                    <span>NEXORA MART</span>
                    <span>VELORA</span>
                  </div>
                </div>
              </article>
            </div>
          </div>

          {/* Education */}

          <div className="journey-column education-column">
            <div className="journey-column-heading">
              <div className="journey-heading-icon">
                <GraduationCap size={21} />
              </div>

              <h3>Education</h3>
            </div>

            <article className="education-card">
              <div className="education-card-top">
                <div className="education-icon">
                  <GraduationCap size={25} />
                </div>

                <span className="education-status">
                  Currently Studying
                </span>
              </div>

              <span className="education-label">
                UNDERGRADUATE DEGREE
              </span>

              <h4>B.Sc. Computer Science</h4>

              <p className="education-institution">
                Federal University of Lafia (FULAFIA)
              </p>

              <div className="education-divider" />

              <div className="education-details">
                <div>
                  <span>ACADEMIC LEVEL</span>
                  <strong>300 Level</strong>
                </div>

                <div>
                  <span>EXPECTED GRADUATION</span>
                  <strong>2028</strong>
                </div>
              </div>

              <p className="education-description">
                Building a strong foundation in computing,
                software development and the principles
                behind modern technology.
              </p>
            </article>

            <div className="education-note">
              <span className="education-note-dot" />

              <p>
                Combining classroom knowledge with practical
                engineering projects and independent learning.
              </p>
            </div>
          </div>
        </div>

        <div className="journey-bottom">
          <div>
            <span>THE DIRECTION</span>

            <h3>Growing into a stronger software engineer.</h3>

            <p>
              Focused on developing the technical depth,
              discipline and experience needed to build
              useful and impactful technology.
            </p>
          </div>

          <a href="#contact">
            Let's connect <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Journey;
