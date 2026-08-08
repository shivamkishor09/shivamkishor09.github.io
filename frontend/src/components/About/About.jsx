import { motion } from "framer-motion";
import profileImage from "../../assets/images/photo_2026-06-30_14-36-29.jpg";
import "./About.css";

const skills = [
  {
    title: "MERN",
    subtitle: "Primary Stack",
    accent: "about-card-cyan",
  },
  {
    title: "C++",
    subtitle: "DSA",
    accent: "about-card-blue",
  },
  {
    title: "React",
    subtitle: "Frontend",
    accent: "about-card-purple",
  },
];

function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="about-section px-6 pb-24 pt-12 text-white sm:px-8 lg:px-10 lg:pb-32 lg:pt-12"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p
            id="about-title"
            className="text-4xl font-bold tracking-normal text-white sm:text-5xl lg:text-6xl"
          >
            ABOUT //
          </p>

          <div aria-hidden="true" className="mt-5 h-px w-20 bg-[#22D3EE]" />

          <div className="mt-9 max-w-3xl space-y-5 text-base leading-8 text-[#9CA3AF] sm:text-lg sm:leading-9">
            <p>
              I&apos;m Shivam Kishor, a 2nd year Mechanical Engineering student
              at NIT Hamirpur with a growing focus on software development and
              building digital products that are useful, reliable, and clear.
            </p>
            <p>
              My path into software has been shaped by continuous learning. I&apos;m
              actively working with the MERN stack, Data Structures and
              Algorithms, React, Node.js, Express, MongoDB, and modern
              JavaScript as I transition from mechanical engineering toward the
              software industry.
            </p>
            <p>
              I&apos;m also a member of SPEC, the Society for Promotion of
              Electronics Culture at NIT Hamirpur, where I collaborate on
              technical events and projects. I&apos;m interested in web development,
              backend development, system design, and solving real-world
              problems through scalable, user-focused applications.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {skills.map((skill) => (
              <article
                key={skill.title}
                className={`about-skill-card ${skill.accent} rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/18 hover:bg-white/[0.045]`}
              >
                <h3 className="text-2xl font-semibold text-white">
                  {skill.title}
                </h3>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#9CA3AF]">
                  {skill.subtitle}
                </p>
              </article>
            ))}
          </div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
          className="about-profile-card mx-auto w-full max-w-md rounded-[28px] border border-white/10 bg-white/[0.03] p-4 shadow-[0_28px_90px_rgba(0,0,0,0.42)] lg:ml-auto"
        >
          <div className="overflow-hidden rounded-[22px] border border-white/10 bg-[#0A0A0A]">
            <img
              src={profileImage}
              alt="Shivam Kishor"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>

          <div className="flex items-end justify-between gap-6 px-2 pb-2 pt-5">
            <div>
              <p className="text-lg font-semibold text-white">Shivam Kishor</p>
              <p className="mt-1 text-sm text-[#9CA3AF]">
                Software Engineer in progress
              </p>
            </div>
            <p className="text-right text-xs font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
              NIT Hamirpur
            </p>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

export default About;
