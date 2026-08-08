import { motion, useReducedMotion } from "framer-motion";
import {
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Youtube,
} from "lucide-react";
import "./Contact.css";

function XIcon({ size = 22 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M5 4L19 20M19 4L5 20" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

const socialLinks = [
  { label: "GitHub", href: "https://github.com/shivamkishor09", icon: Github },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shivamkishor09",
    icon: Linkedin,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/shivamkishor09",
    icon: Instagram,
  },
  { label: "X", href: "https://x.com/shivamkishor09", icon: XIcon },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@shivamkishor09",
    icon: Youtube,
  },
  {
    label: "Email",
    href: "mailto:shivamkishor09@gmail.com",
    icon: Mail,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function Contact() {
  const reduceMotion = useReducedMotion();
  const initial = reduceMotion ? false : "hidden";

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="contact-shell">
        <motion.header
          className="contact-header"
          variants={fadeUp}
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 id="contact-title">
            LET&apos;S CONNECT <span aria-hidden="true">//</span>
          </h2>
          <p>
            I&apos;m always open to <strong>internships</strong>, freelance opportunities, {" "}
            <strong>collaborations</strong>, and exciting <strong>software projects</strong>.
            <br /> Let&apos;s build something amazing together.
          </p>
        </motion.header>

        <motion.ul
          className="contact-socials"
          aria-label="Social links"
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.075, delayChildren: 0.08 } },
          }}
        >
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <motion.li key={label} variants={fadeUp}>
              <a
                className="contact-social-card"
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={label}
                title={label}
              >
                <Icon size={23} strokeWidth={1.8} />
              </a>
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          className="contact-actions"
          variants={fadeUp}
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.55 }}
          transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <a className="contact-button contact-button-primary" href="/resume.pdf" download>
            <Download aria-hidden="true" size={19} />
            Download Resume
          </a>
          <a
            className="contact-button contact-button-secondary"
            href="mailto:shivamkishor09@gmail.com"
          >
            <Mail aria-hidden="true" size={19} />
            Email Me
          </a>
        </motion.div>

        <motion.footer
          className="contact-footer"
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.8, delay: 0.12 }}
        >
          <p className="contact-copyright">© 2026 Shivam Kishor</p>
          <p>Designed &amp; Developed by Shivam Kishor</p>
          <p>Made with React <span>•</span> Tailwind CSS <span>•</span> Framer Motion</p>
        </motion.footer>
      </div>
    </section>
  );
}

export default Contact;
