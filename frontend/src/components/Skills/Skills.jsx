import { motion, useReducedMotion } from "framer-motion";
import {
  Atom,
  Binary,
  Boxes,
  Braces,
  Code2,
  CodeXml,
  Coffee,
  Database,
  FileJson,
  GitBranch,
  Github,
  Leaf,
  Monitor,
  Paintbrush,
  Route,
  Server,
  Terminal,
  Wind,
  Wrench,
} from "lucide-react";
import "./Skills.css";

const categories = [
  {
    title: "Languages",
    icon: Code2,
    technologies: [
      { name: "C++", icon: Binary },
      { name: "Python", icon: Braces },
      { name: "Java", icon: Coffee },
      { name: "JavaScript", icon: FileJson },
    ],
  },
  {
    title: "Frontend",
    icon: Monitor,
    technologies: [
      { name: "HTML5", icon: CodeXml },
      { name: "CSS3", icon: Paintbrush },
      { name: "Tailwind CSS", icon: Wind },
      { name: "React", icon: Atom },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    technologies: [
      { name: "Node.js", icon: Boxes },
      { name: "Express.js", icon: Route },
    ],
  },
  {
    title: "Database",
    icon: Database,
    technologies: [{ name: "MongoDB", icon: Leaf }],
  },
  {
    title: "Tools & Environment",
    icon: Wrench,
    technologies: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: Github },
      { name: "Arch Linux", icon: Terminal },
    ],
  },
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const cardGrid = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.075, delayChildren: 0.08 } },
};

function Skills() {
  const reduceMotion = useReducedMotion();
  const animation = reduceMotion ? { opacity: 1, y: 0 } : undefined;

  return (
    <section id="skills" className="skills-section" aria-labelledby="skills-title">
      <div className="skills-shell">
        <motion.header
          className="skills-header"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          animate={animation}
          viewport={{ once: true, amount: 0.55 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 id="skills-title">
            SKILLS <span aria-hidden="true">//</span>
          </h2>
          <p>
            Technologies and tools I use to build {" "}
            <strong>modern web applications.</strong>
          </p>
        </motion.header>

        <div className="skills-categories">
          {categories.map(({ title, icon: CategoryIcon, technologies }) => (
            <motion.article
              className="skill-category"
              key={title}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              animate={animation}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="category-heading">
                <CategoryIcon aria-hidden="true" size={27} strokeWidth={1.8} />
                <h3>{title}</h3>
                <span aria-hidden="true" />
              </div>

              <motion.div
                className="technology-grid"
                variants={cardGrid}
                initial="hidden"
                whileInView="visible"
                animate={reduceMotion ? "visible" : undefined}
                viewport={{ once: true, amount: 0.2 }}
              >
                {technologies.map(({ name, icon: TechnologyIcon }) => (
                  <motion.div
                    className="technology-card"
                    key={name}
                    variants={reveal}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    tabIndex="0"
                  >
                    <span className="technology-icon" aria-hidden="true">
                      <TechnologyIcon size={42} strokeWidth={1.55} />
                    </span>
                    <h4>{name}</h4>
                  </motion.div>
                ))}
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
