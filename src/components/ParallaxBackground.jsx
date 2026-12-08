import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

const ParallaxBackground = ({ imageUrl, isLoaded = true, className = "" }) => {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const transform = useTransform(
    scrollYProgress,
    (progress) => `translate3d(0, ${(-2 - progress * 16).toFixed(3)}%, 0)`,
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-clip z-0"
    >
      <div className="absolute inset-x-0 top-0 h-[250%]">
        <motion.div
          className={`sticky top-0 -mx-2 h-[50%] bg-cover bg-center bg-no-repeat will-change-transform transition-[filter] duration-700 ${
            isLoaded ? "" : "blur-md"
          } ${className}`}
          style={{
            backgroundImage: `url('${imageUrl}')`,
            backfaceVisibility: "hidden",
            transform: prefersReducedMotion
              ? "translate3d(0, 0, 0)"
              : transform,
          }}
        />
      </div>
    </div>
  );
};

export default ParallaxBackground;
