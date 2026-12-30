
import {
  ArrowRight,
  ArrowUpRight,
  Send,
  Github,
  Download,
  Sparkles,
  MessageCircle,
  Mail,
} from 'lucide-react';

import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-background-glow"></div>

      <div className="hero-container">
        {/* LEFT CONTENT */}
        <div className="hero-content">

          <div className="hero-eyebrow">
            <span className="hero-eyebrow-line"></span>
            <span>SOFTWARE DEVELOPMENT & TECHNOLOGY</span>
          </div>

          <div className="hero-intro">
            <p className="hero-greeting">Hello, I'm James Joshua</p>

            <h1 className="hero-title">
              Building
              <span>with purpose.</span>
              Creating
              <span className="hero-title-outline">with impact.</span>
            </h1>
          </div>

          <h2 className="hero-subtitle">
            Software Engineer <span>&</span> Technology Builder
          </h2>

          <p className="hero-description">
            I build meaningful digital experiences and practical
            software solutions. I'm driven by curiosity, thoughtful
            engineering and the belief that technology should solve
            real-world problems.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              Explore My Work
              <ArrowRight size={18} />
            </a>

            <a href="#contact" className="btn btn-outline">
              Let's Connect
              <ArrowUpRight size={18} />
            </a>
          </div>

          <a
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            className="hero-resume-link"
            download="James-Joshua-Chika-CV.pdf"
          >
            <Download size={16} />
            Download my CV
          </a>

          {/* SOCIAL & CONTACT LINKS */}
          <div className="hero-socials">
            <span>FIND ME ONLINE</span>

            <div className="social-links">
              <a
                href="https://github.com/jotech-dev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <Github size={19} />
              </a>

              <a
                href="https://t.me/Jotechdev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                title="Telegram"
              >
                <Send size={18} />
              </a>

              <a
                href="https://wa.me/2349124405220"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <MessageCircle size={19} />
              </a>

              <a
                href="mailto:talktojotech24@gmail.com"
                aria-label="Email"
                title="Email"
              >
                <Mail size={19} />
              </a>
            </div>
          </div>

        </div>

        {/* RIGHT PORTRAIT */}
        <div className="hero-visual">

          <div className="portrait-number">01 / INTRODUCTION</div>

          <div className="portrait-frame">
            <img
              src={`${import.meta.env.BASE_URL}images/james-joshua.jpg`}
              alt="James Joshua Chika"
              className="hero-portrait"
            />

            <div className="portrait-overlay"></div>

            <div className="portrait-corner portrait-corner-top"></div>
            <div className="portrait-corner portrait-corner-bottom"></div>

            <div className="portrait-caption">
              <span>JAMES JOSHUA CHIKA</span>
              <span>SOFTWARE ENGINEER</span>
            </div>
          </div>

          <div className="floating-card">
            <div className="floating-icon">
              <Sparkles size={20} />
            </div>

            <div>
              <strong>Building with Purpose</strong>
              <p>Engineering meaningful solutions.</p>
            </div>
          </div>

          <div className="portrait-side-label">
            DESIGN · ENGINEERING · INNOVATION
          </div>

        </div>
      </div>

      <div className="hero-bottom">
        <span>SCROLL TO EXPLORE</span>
        <div className="scroll-line"></div>
      </div>

      <div className="hero-watermark">JJ.</div>
    </section>
  );
}

export default Hero;
