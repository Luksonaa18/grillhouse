
"use client";

import Image from "next/image";
import { useState } from "react";
import { MENU_ITEMS, MENU_CATEGORIES } from "../contants/items";


const MenuPage = () => {
  const [activeCategory, setActiveCategory] = useState(1);

  const filteredItems = MENU_ITEMS.filter(
    (item) => item.categoryId === activeCategory
  );

  const activeCategoryData = MENU_CATEGORIES.find(
    (category) => category.id === activeCategory
  );

  return (
    <main className="min-h-screen bg-[#171513] px-5 pb-20 pt-28 text-[#F2E8D5]">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <span className="text-xs uppercase tracking-[0.4em] text-[#D6B477]">
            The Grill House
          </span>

          <h1 className="mt-4 text-4xl font-semibold md:text-6xl">
            ჩვენი მენიუ
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/50">
            აღმოაჩინეთ ქართული სამზარეულოს ავთენტური გემოები,
            ტრადიციული რეცეპტები და სიყვარულით მომზადებული კერძები.
          </p>

          <div className="mx-auto mt-7 h-px w-20 bg-[#D6B477]" />
        </div>

        <div className="mb-12 flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`shrink-0 border px-5 py-3 text-sm transition-all duration-300 ${
                activeCategory === category.id
                  ? "border-[#D6B477] bg-[#D6B477] text-[#171513]"
                  : "border-white/10 text-white/60 hover:border-[#D6B477] hover:text-[#D6B477]"
              }`}
            >
              {category.name.ka}
            </button>
          ))}
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-semibold md:text-3xl">
            {activeCategoryData?.name.ka}
          </h2>

          <div className="mt-3 h-px w-12 bg-[#D6B477]" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden border border-white/10 bg-[#211E1A] transition-all duration-300 hover:border-[#D6B477]/50"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.itemImage}
                  alt={item.name.ka}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold leading-snug">
                    {item.name.ka}
                  </h3>

                  <span className="shrink-0 text-lg font-semibold text-[#D6B477]">
                    {item.price} ₾
                  </span>
                </div>

                <p className="mt-3 text-sm leading-7 text-white/50">
                  {item.description.ka}
                </p>

                <div className="mt-5 h-px w-full bg-white/10" />

                <p className="mt-3 text-xs tracking-wide text-[#D6B477]/70">
                  The Grill House
                </p>
              </div>
            </article>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <p className="py-20 text-center text-white/40">
            ამ კატეგორიაში კერძები ჯერ არ არის დამატებული.
          </p>
        )}
      </div>
    </main>
  );
};

export default MenuPage;
