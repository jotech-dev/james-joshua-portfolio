
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import './About.css';

const phrases = [
  'An engineer',
  'A problem solver',
  'A creator',
  'A technology builder',
];

function About() {
  const aboutRef = useRef<HTMLElement | null>(null);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = aboutRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);

        if (entry.isIntersecting) {
          section.classList.add('about--active');
        } else {
          section.classList.remove('about--active');
        }
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const interval = window.setInterval(() => {
      setPhraseIndex((current) => (current + 1) % phrases.length);
    }, 3000);

    return () => {
      window.clearInterval(interval);
    };
  }, [isVisible]);

  return (
    <section
      ref={aboutRef}
      className="about section"
      id="about"
    >
      <div className="container">
        <div className="about-top">
          <span className="section-label">ABOUT ME</span>
          <span className="about-index">THE PERSON BEHIND THE CODE</span>
        </div>

        <div className="about-layout">
          <div className="about-heading-wrap">
            <span className="about-eyebrow">
              A MINDSET BUILT AROUND CURIOSITY
            </span>

            <h2 className="about-title">
              <span className="about-title-line">
                Curious by <span>nature.</span>
              </span>

              <span
                className="about-title-line about-dynamic-line"
                aria-live="polite"
              >
                <span
                  className="about-dynamic-track"
                  style={{
                    transform: `translateY(-${phraseIndex * 1.08}em)`,
                  }}
                >
                  {phrases.map((phrase) => (
                    <span
                      className="about-dynamic-phrase"
                      key={phrase}
                    >
                      {phrase}
                    </span>
                  ))}
                </span>
              </span>

              <span className="about-title-line about-title-accent">
                by passion.
              </span>

              <span className="about-title-line about-title-outline">
                A builder by choice.
              </span>
            </h2>
          </div>

          <div className="about-intro">
            <div className="about-intro-line">
              <span />
              <span>WHO I AM</span>
            </div>

            <p className="about-description">
              I'm James Joshua, a software engineer and technology
              builder passionate about creating useful digital
              experiences. I enjoy solving problems, bringing ideas
              to life and constantly pushing my engineering skills
              further.
            </p>

            <a href="#projects" className="about-link">
              Explore my work
              <ArrowUpRight size={18} />
            </a>

            <div className="about-signature">
              <span>JAMES JOSHUA</span>
              <span>SOFTWARE ENGINEER & TECHNOLOGY BUILDER</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
