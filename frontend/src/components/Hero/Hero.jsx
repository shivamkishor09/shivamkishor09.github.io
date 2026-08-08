import { motion } from "framer-motion";
import { ArrowDown, Github, Instagram, Linkedin, Twitter } from "lucide-react";
import "./Hero.css";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/shivamkishor09",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shivamkishor09",
    icon: Linkedin,
  },
  {
    label: "Twitter/X",
    href: "https://x.com/shivamkishor09",
    icon: Twitter,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/shivamkishor09",
    icon: Instagram,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="hero-section relative flex min-h-screen items-center justify-center overflow-hidden bg-transparent px-6 py-[100px] text-center text-white sm:px-8 lg:px-10"
    >
      <motion.div
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.09, delayChildren: 0.08 }}
        className="mx-auto flex w-full max-w-5xl flex-col items-center"
      >
        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="text-xs font-semibold uppercase tracking-[0.38em] text-[#22D3EE] sm:text-sm"
        >
          Hello, I&apos;m
        </motion.p>

        <motion.h1
          id="hero-title"
          variants={fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-6 text-[clamp(3.6rem,10vw,6.25rem)] font-bold leading-[0.95] tracking-normal text-white"
        >
          Shivam{" "}
          <span className="hero-name-gradient inline-block">Kishor</span>
        </motion.h1>

        <motion.a
          variants={fadeUp}
          transition={{ duration: 0.58, ease: "easeOut" }}
          href="https://github.com/shivamkishor09"
          target="_blank"
          rel="noreferrer"
          className="mt-5 rounded-full px-3 py-1 text-sm font-medium text-[#22D3EE] outline-none transition hover:text-white focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
        >
          @shivamkishor09
        </motion.a>

        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.58, ease: "easeOut" }}
          className="mt-8 max-w-[700px] text-balance text-lg leading-8 text-[#9CA3AF] sm:text-xl sm:leading-9"
        >
          Software Engineer passionate about building
          <br className="hidden sm:block" /> fast, scalable and beautiful
          digital experiences.
        </motion.p>

        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.58, ease: "easeOut" }}
          className="mt-10 flex items-center justify-center gap-4"
          aria-label="Social links"
        >
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="hero-social-button grid h-12 w-12 place-items-center rounded-full border border-white/18 text-white outline-none transition duration-200 hover:scale-105 hover:border-[#22D3EE] hover:text-[#22D3EE] focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
            >
              <Icon aria-hidden="true" size={20} strokeWidth={2} />
            </a>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.58, ease: "easeOut" }}
          className="mt-12 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
        >
          <a
            href="#projects"
            className="hero-primary-button inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#22D3EE] px-8 py-3 text-base font-semibold text-[#020617] outline-none transition duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] sm:w-auto"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-white/18 px-8 py-3 text-base font-semibold text-white outline-none transition duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE] hover:text-[#22D3EE] focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] sm:w-auto"
          >
            Contact Me
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#projects"
        aria-label="Scroll to projects"
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.9, ease: "easeOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 rounded-full p-2 text-[#9CA3AF] outline-none transition hover:text-[#22D3EE] focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
      >
        <ArrowDown aria-hidden="true" size={22} strokeWidth={1.8} />
      </motion.a>
    </section>
  );
}

export default Hero;
