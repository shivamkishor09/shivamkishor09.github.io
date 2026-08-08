import { useEffect, useRef } from "react";
import "./VantaBackground.css";

function VantaBackground() {
  const backgroundRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || !backgroundRef.current) return undefined;

    let effect;
    let cancelled = false;
    const isMobile = window.matchMedia("(max-width: 640px)").matches;

    Promise.all([import("three"), import("vanta/dist/vanta.net.min")]).then(
      ([THREE, { default: NET }]) => {
        if (cancelled || !backgroundRef.current) return;

        effect = NET({
          el: backgroundRef.current,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          scale: 1,
          scaleMobile: 1,
          color: 0x22d3ee,
          backgroundColor: 0x050505,
          points: isMobile ? 7 : 10,
          maxDistance: isMobile ? 18 : 21,
          spacing: isMobile ? 22 : 18,
          showDots: true,
        });
      },
    );

    return () => {
      cancelled = true;
      effect?.destroy();
    };
  }, []);

  return <div ref={backgroundRef} className="vanta-background" aria-hidden="true" />;
}

export default VantaBackground;
