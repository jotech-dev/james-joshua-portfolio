
import {
  Code,
  Send,
  MessageCircle,
  Mail,
  ArrowUp,
  ArrowUpRight,
} from 'lucide-react';

import './Footer.css';

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span className="footer-logo-icon">
                <Code size={20} />
              </span>

              <span>
                JAMES <strong>JOSHUA</strong>
              </span>
            </a>

            <p>
              Software Engineer & Technology Builder.
              Building with curiosity and creating with purpose.
            </p>

            <div className="footer-socials">
              <a
                href="https://github.com/jotech-dev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Code size={18} />
              </a>

              <a
                href="https://t.me/Jotechdev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
              >
                <Send size={18} />
              </a>

              <a
                href="https://wa.me/2349124405220"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>

              <a
                href="mailto:talktojotech24@gmail.com"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div className="footer-navigation">
            <h4>Quick Links</h4>

            <nav aria-label="Footer navigation">
              {footerLinks.map((link) => (
                <a href={link.href} key={link.label}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-cta">
            <span>HAVE A PROJECT IN MIND?</span>

            <h3>
              Let's create
              <br />
              something meaningful.
            </h3>

            <a href="#contact">
              Get in touch
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} James Joshua. All rights reserved.
          </p>

          <p className="footer-bottom-tagline">
            Building with curiosity. Creating with purpose.
          </p>

          <a href="#home" className="footer-back-top">
            Back to top
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
