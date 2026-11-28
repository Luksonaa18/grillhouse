"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IoClose, IoMenu, IoArrowForward } from "react-icons/io5";
import { AnimatePresence, motion } from "framer-motion";
import { navBarItems } from "@/app/contants/navItems";
import logo from "@/app/favicon.ico";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 z-40 w-full border-b border-white/10 bg-[#171513]/95 text-[#F2E8D5] backdrop-blur-xl">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link href="/" className="relative z-50">
            <Image
              src={logo}
              alt="The Grill House"
              width={150}
              height={100}
              priority
              className="h-16 w-auto object-contain"
            />
          </Link>

          <div className="hidden items-center gap-10 md:flex">
            {navBarItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group relative text-sm font-medium tracking-wide text-[#F2E8D5]/75 transition-colors hover:text-[#D6B477]"
              >
                {item.name}
                <span className="absolute -bottom-2 left-0 h-px w-0 bg-[#D6B477] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          <Link
            href="/menu"
            className="hidden items-center gap-2 border border-[#D6B477]/60 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#D6B477] transition-all duration-300 hover:bg-[#D6B477] hover:text-[#171513] md:flex"
          >
            Explore Menu
            <IoArrowForward />
          </Link>

          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open navigation menu"
            className="flex h-11 w-11 items-center justify-center border border-white/15 text-2xl transition-colors hover:border-[#D6B477] hover:text-[#D6B477] md:hidden"
          >
            <IoMenu />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm md:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                damping: 28,
                stiffness: 240,
              }}
              className="fixed right-0 top-0 z-[60] flex h-full w-[85%] max-w-sm flex-col bg-[#171513] px-8 py-8 text-[#F2E8D5] md:hidden"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <Image
                  src={logo}
                  alt="The Grill House"
                  width={120}
                  height={80}
                  className="h-14 w-auto object-contain"
                />

                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center border border-white/15 text-2xl transition-colors hover:text-[#D6B477]"
                >
                  <IoClose />
                </button>
              </div>

              <div className="mt-12">
                <p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-[#D6B477]">
                  Discover The Grill House
                </p>

                <ul className="flex flex-col">
                  {navBarItems.map((item, index) => (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.08 }}
                      className="border-b border-white/10"
                    >
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center justify-between py-5 text-lg transition-colors hover:text-[#D6B477]"
                      >
                        {item.name}
                        <IoArrowForward className="text-[#D6B477]" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto border-t border-white/10 pt-6">
                <p className="text-xs uppercase tracking-[0.2em] text-[#D6B477]">
                  The Grill House
                </p>
                <p className="mt-2 text-sm text-white/40">
                  Authentic Georgian Taste.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
