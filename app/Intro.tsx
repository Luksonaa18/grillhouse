"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import logo from "@/app/favicon.ico";
const Intro = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#171513]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.75, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex flex-col items-center"
          >
            <div className="relative h-44 w-44 md:h-60 md:w-60">
              <Image
                src={logo}
                alt="The Grill House"
                fill
                priority
                sizes="(max-width: 768px) 176px, 240px"
                className="object-contain"
              />
            </div>

            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 100, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-5 h-px bg-[#D6B477]"
            />

            <motion.h1
              initial={{ opacity: 0, letterSpacing: "0.1em" }}
              animate={{ opacity: 1, letterSpacing: "0.35em" }}
              transition={{ duration: 1, delay: 1 }}
              className="mt-6 text-center text-sm font-semibold text-[#F2E8D5] md:text-lg"
            >
              THE GRILL HOUSE
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="mt-3 text-[10px] uppercase tracking-[0.35em] text-[#D6B477]/70"
            >
              ქართული გემოების სამყარო
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2.2, ease: "linear" }}
            className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#D6B477]"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Intro;
