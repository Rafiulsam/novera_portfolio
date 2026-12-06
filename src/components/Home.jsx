import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const Home = () => {
  const [bgLoaded, setBgLoaded] = useState(false);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 350]);

  useEffect(() => {
    const img = new Image();
    img.src = "background.avif";
    img.onload = () => {
      setBgLoaded(true);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden h-[130dvh] text-white text-center"
    >
      {/* Background Image */}
      <motion.div
        className={`absolute inset-x-0 -top-0 -bottom-0 bg-cover bg-center bg-no-repeat transition-[filter] duration-700 will-change-transform ${bgLoaded ? "blur-0" : "blur-md"}`}
        style={{
          backgroundImage: "url('background.avif')",
          y: backgroundY,
          zIndex: 0,
        }}
      />

      {/* Black Overlay */}
      <div className="absolute inset-0 bg-black/30 z-10 h-full" />

      {/* Foreground Content */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-20 px-4  flex flex-col items-center justify-center h-lvh"
      >
        <h1
          className="text-8xl font-bold mb-4"
          style={{ textShadow: "4px 4px 10px rgba(0, 0, 0, 0.6)" }}
        >
          Hi, I'm Novera
        </h1>
        <p className="text-xl text-gray-200">
          Narrating dreams and feelings through form and color.
        </p>
      </motion.div>
    </section>
  );
};

export default Home;
