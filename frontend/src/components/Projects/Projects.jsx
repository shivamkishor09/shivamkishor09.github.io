import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import portfolioImage from "../../assets/images/projects/portfolio-dashboard.webp";
import campusImage from "../../assets/images/projects/campus-connect.webp";
import finTrackImage from "../../assets/images/projects/fin-track.webp";
import "./Projects.css";

const projects = [
  {
    title: "Portfolio Website",
    label: "PERSONAL PORTFOLIO",
    image: portfolioImage,
    imageAlt: "Dark modern developer portfolio homepage",
    description:
      "A premium developer portfolio built with React, Vite, Tailwind CSS and Framer Motion featuring smooth animations, responsive design, reusable components and modern UI.",
    technologies: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    liveUrl: "#home",
    githubUrl: "https://github.com/shivamkishor09",
  },
  {
    title: "CampusConnect",
    image: campusImage,
    imageAlt: "Dark student collaboration dashboard with events and discussions",
    description:
      "A campus collaboration platform where students can share notes, discover events, discuss ideas, and connect through a clean and responsive interface.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    liveUrl: "#projects",
    githubUrl: "https://github.com/shivamkishor09",
  },
  {
    title: "FinTrack",
    image: finTrackImage,
    imageAlt: "Dark personal finance dashboard with charts and transactions",
    description:
      "A personal finance tracker to manage income, expenses, savings, budgets, and monthly analytics with beautiful visualizations.",
    technologies: ["React", "Express", "MongoDB", "Chart.js"],
    liveUrl: "#projects",
    githubUrl: "https://github.com/shivamkishor09",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
  },
};

function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-title">
      <div className="projects-shell">
        <motion.header
          className="projects-header"
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.55 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 id="projects-title">
            ALL PROJECTS <span aria-hidden="true">//</span>
          </h2>
          <p>
            A collection of projects showcasing my journey in {" "}
            <strong>full-stack development</strong> and problem solving.
          </p>
        </motion.header>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {projects.map((project) => (
            <motion.article
              className="project-card"
              key={project.title}
              variants={cardVariants}
            >
              <div className="project-image-wrap">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="project-image"
                  loading="lazy"
                />
                {project.label && (
                  <span className="project-featured">{project.label}</span>
                )}
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <ul className="project-technologies" aria-label={`${project.title} technologies`}>
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>

                <div className="project-actions">
                  <a className="project-button project-button-primary" href={project.liveUrl}>
                    Live Demo
                    <ArrowUpRight aria-hidden="true" size={17} strokeWidth={2} />
                  </a>
                  <a
                    className="project-button project-button-secondary"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github aria-hidden="true" size={17} strokeWidth={2} />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
