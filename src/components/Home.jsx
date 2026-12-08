import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import ParallaxBackground from "./ParallaxBackground";

const Home = () => {
  const [bgLoaded, setBgLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = "background.avif";
    if (img.complete) {
      setBgLoaded(true);
    } else {
      img.onload = () => {
        setBgLoaded(true);
      };
    }
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-clip h-[130dvh] text-white text-center"
      // style={{ height: "calc(100% - 200lvh)" }}
    >
      {/* Background Image */}
      <ParallaxBackground imageUrl="background.avif" isLoaded={bgLoaded} />

      {/* Black Overlay */}
      <div className="absolute inset-0 bg-black/30 z-10 h-full" />

      {/* Foreground Content */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-20 px-4 flex flex-col items-center justify-center h-lvh"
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
