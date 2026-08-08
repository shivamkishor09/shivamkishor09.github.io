import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

function MobileMenu({ isOpen, links, onClose }) {
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="fixed inset-0 z-[60] bg-black/45 backdrop-blur-sm md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <motion.nav
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.42, ease: "easeOut" }}
            className="flex min-h-screen flex-col bg-[#080808]/95 px-5 pb-8 pt-5 text-white"
          >
            <div className="flex items-center justify-between">
              <a
                href="#home"
                aria-label="SK home"
                onClick={onClose}
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/12 bg-white/[0.06] text-sm font-bold tracking-wide outline-none transition hover:bg-white/[0.1] focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                SK
              </a>

              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={onClose}
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/12 bg-white/[0.06] text-white outline-none transition hover:bg-white/[0.1] focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <X aria-hidden="true" size={22} strokeWidth={2.2} />
              </button>
            </div>

            <ul className="mt-20 flex flex-1 flex-col gap-2" role="list">
              {links.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.08 + index * 0.06,
                    ease: "easeOut",
                  }}
                >
                  <a
                    href={link.href}
                    onClick={onClose}
                    className="block rounded-2xl px-2 py-4 text-4xl font-semibold text-white/78 outline-none transition hover:text-white focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.a
              href="#contact"
              onClick={onClose}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.38, ease: "easeOut" }}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/80 px-6 text-base font-semibold text-white outline-none transition hover:scale-[1.02] hover:bg-white hover:text-black focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Contact
            </motion.a>
          </motion.nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default MobileMenu;
