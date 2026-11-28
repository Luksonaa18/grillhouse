"use client";
import Image from "next/image";
import Link from "next/link";
import { IoArrowUp, IoArrowForward } from "react-icons/io5";
import { navBarItems } from "@/app/contants/navItems";
import logo from "@/app/favicon.ico";

const Footer = () => {
  return (
    <footer className="bg-[#171513] text-[#F2E8D5] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <Image
                src={logo}
                alt="The Grill House"
                width={160}
                height={110}
                className="h-24 w-auto object-contain"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/45">
              გელოდებით The Grill House-ში, სადაც ქართული ტრადიციები, გამორჩეული
              გემოები და ნამდვილი სტუმართმოყვარეობა ერთმანეთს ხვდება.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#D6B477]" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#D6B477]">
                ქართული გემო და ტრადიცია
              </span>
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#D6B477]">
              ნავიგაცია
            </h3>

            <ul className="flex flex-col gap-4">
              {navBarItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-[#D6B477]"
                  >
                    <span className="h-px w-0 bg-[#D6B477] transition-all duration-300 group-hover:w-4" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#D6B477]">
              ჩვენი მენიუ
            </h3>

            <p className="mb-6 text-sm leading-7 text-white/45">
              აღმოაჩინეთ ჩვენი მრავალფეროვანი მენიუ და დააგემოვნეთ ტრადიციული
              ქართული კერძები.
            </p>

            <Link
              href="/menu"
              className="inline-flex items-center gap-3 border border-[#D6B477]/50 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#D6B477] transition-all duration-300 hover:bg-[#D6B477] hover:text-[#171513]"
            >
              მენიუს ნახვა
              <IoArrowForward />
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-5 pt-8 sm:flex-row">
          <p className="text-center text-xs text-white/35">
            © 2026 The Grill House. ყველა უფლება დაცულია.
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="გვერდის დასაწყისში დაბრუნება"
            className="flex h-11 w-11 items-center justify-center border border-white/10 text-[#D6B477] transition-all duration-300 hover:border-[#D6B477] hover:bg-[#D6B477] hover:text-[#171513]"
          >
            <IoArrowUp className="text-xl" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
