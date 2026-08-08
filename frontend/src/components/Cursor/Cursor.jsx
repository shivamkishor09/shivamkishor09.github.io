import { useEffect, useRef } from "react";
import "./Cursor.css";

const INTERACTIVE_SELECTOR = "a, button, input, textarea, select, [role='button']";

function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const canUseCustomCursor = window.matchMedia("(pointer: fine)").matches
      && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!dot || !ring || !canUseCustomCursor) return undefined;

    let animationFrame;
    const target = { x: -50, y: -50 };
    const trailing = { x: -50, y: -50 };
    document.documentElement.classList.add("custom-cursor-enabled");

    const animateRing = () => {
      trailing.x += (target.x - trailing.x) * 0.14;
      trailing.y += (target.y - trailing.y) * 0.14;
      ring.style.transform = `translate3d(${trailing.x - 19}px, ${trailing.y - 19}px, 0)`;
      animationFrame = requestAnimationFrame(animateRing);
    };

    const handlePointerMove = (event) => {
      target.x = event.clientX;
      target.y = event.clientY;
      dot.style.transform = `translate3d(${event.clientX - 3}px, ${event.clientY - 3}px, 0)`;
      dot.classList.add("is-visible");
      ring.classList.add("is-visible");
      ring.classList.toggle(
        "is-interactive",
        Boolean(event.target.closest(INTERACTIVE_SELECTOR)),
      );
    };

    const handlePointerDown = () => ring.classList.add("is-pressed");
    const handlePointerUp = () => ring.classList.remove("is-pressed");
    const handlePointerLeave = () => {
      dot.classList.remove("is-visible");
      ring.classList.remove("is-visible");
    };

    animationFrame = requestAnimationFrame(animateRing);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(animationFrame);
      document.documentElement.classList.remove("custom-cursor-enabled");
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
    </>
  );
}

export default Cursor;
