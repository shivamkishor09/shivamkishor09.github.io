import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import MobileMenu from "./MobileMenu";
import "./Navbar.css";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
];

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed left-0 right-0 top-2 z-50 px-2 sm:top-3 sm:px-3 lg:top-3 lg:px-4"
      >
        <nav
          aria-label="Primary navigation"
          style={{
            background: isScrolled
              ? "rgba(8, 8, 8, 0.86)"
              : "rgba(15, 15, 15, 0.75)",
          }}
          className={`navbar-glass mx-auto flex w-full max-w-6xl items-center justify-between rounded-[18px] px-4 transition-all duration-300 ease-out sm:px-5 lg:px-6 ${
            isScrolled
              ? "h-14 shadow-nav-scrolled"
              : "h-16 shadow-nav"
          }`}
        >
          <a
            href="#home"
            aria-label="SK home"
            className="group grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.06] text-sm font-bold tracking-wide text-white outline-none transition duration-200 hover:border-white/22 hover:bg-white/[0.1] focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <span className="transition-transform duration-200 group-hover:scale-105 ">
              SHIVAM // KISHOR
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="nav-link relative inline-flex px-4 py-2 text-sm font-medium text-white/68 outline-none transition-colors duration-200 hover:text-white focus-visible:text-white focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black lg:px-5"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="hidden rounded-full border border-white/72 px-5 py-2 text-sm font-semibold text-white outline-none transition-all duration-200 hover:scale-[1.03] hover:bg-white hover:text-black focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black md:inline-flex"
          >
            Contact
          </a>

          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMobileMenuOpen(true)}
            className="inline-grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.06] text-white outline-none transition duration-200 hover:border-white/22 hover:bg-white/[0.1] focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black md:hidden"
          >
            <Menu aria-hidden="true" size={21} strokeWidth={2.2} />
          </button>
        </nav>
      </motion.header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        links={navLinks}
        onClose={closeMobileMenu}
      />
    </>
  );
}

export default Navbar;
