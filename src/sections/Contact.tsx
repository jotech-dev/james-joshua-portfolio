
import {
  Code,
  MessageCircle,
  Send,
  ArrowUpRight,
  Mail,
} from 'lucide-react';

import './Contact.css';

const contactMethods = [
  {
    icon: Code,
    title: 'GitHub',
    description: 'Explore my code and development projects.',
    label: 'Visit GitHub',
    href: 'https://github.com/jotech-dev',
  },
  {
    icon: Send,
    title: 'Telegram',
    description: 'Connect with me directly on Telegram.',
    label: 'Message on Telegram',
    href: 'https://t.me/Jotechdev',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    description: 'Have a conversation or discuss an opportunity.',
    label: 'Chat on WhatsApp',
    href: 'https://wa.me/2349124405220',
  },
  {
    icon: Mail,
    title: 'Email',
    description: 'Reach out for collaborations and enquiries.',
    label: 'Send an Email',
    href: 'mailto:talktojotech24@gmail.com',
  },
];

function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="contact-heading">
          <span className="section-label">
            GET IN TOUCH
          </span>

          <h2 className="section-heading">
            Have something
            <br />
            <span>in mind?</span>
          </h2>

          <p>
            I'm open to meaningful conversations, collaborations,
            learning opportunities and interesting technology projects.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-message">
            <span className="contact-eyebrow">
              LET'S MAKE IT HAPPEN
            </span>

            <h3>
              Good ideas begin
              <br />
              with a conversation.
            </h3>

            <p>
              Whether you're building something interesting,
              exploring an opportunity or simply want to connect,
              I'd be glad to hear from you.
            </p>

            <div className="contact-availability">
              <span className="contact-availability-dot" />
              Open to meaningful connections
            </div>
          </div>

          <div className="contact-methods">
            {contactMethods.map((method) => {
              const Icon = method.icon;

              return (
                <a
                  className="contact-card"
                  href={method.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={method.title}
                >
                  <div className="contact-card-icon">
                    <Icon size={22} />
                  </div>

                  <div className="contact-card-content">
                    <h4>{method.title}</h4>
                    <p>{method.description}</p>

                    <span className="contact-card-link">
                      {method.label}
                      <ArrowUpRight size={15} />
                    </span>
                  </div>

                  <ArrowUpRight
                    className="contact-card-arrow"
                    size={19}
                  />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
