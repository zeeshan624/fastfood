"use client";
import { useRef, useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Swiper as SwiperType } from "swiper";
import { useRouter } from "next/navigation";
import "swiper/css";

// Slug must match the category values used in admin panel + /menu page
const CATEGORIES = [
  { slug: "mex-it-up", name: "Let's Mex It Up", image: "https://placehold.co/200x200/f5f5f5/333?text=Mex+It+Up" },
  { slug: "everyday-value", name: "Everyday Value", image: "https://placehold.co/200x200/f5f5f5/333?text=Everyday+Value" },
  { slug: "menu", name: "Ala-Carte-&-Combos", image: "https://placehold.co/200x200/f5f5f5/333?text=Combos" },
  { slug: "top-deals", name: "Signature-Boxes",image: "https://placehold.co/200x200/f5f5f5/333?text=Signature+Boxes " },
  { slug: "sharing", name: "Sharing", image: "https://placehold.co/200x200/f5f5f5/333?text=Sharing" },
  { slug: "best-sellers", name: "Snacks-&-Beverages", image: "https://placehold.co/200x200/f5f5f5/333?text=Snacks" },
  { slug: "condiments", name: "Condiments", image: "https://placehold.co/200x200/f5f5f5/333?text=Condiments" },
  { slug: "midnight", name: "Midnight (Start at 12 am)", image: "https://placehold.co/200x200/f5f5f5/333?text=Midnight" },
];

export default function ExploreMenu() {
  const swiperRef = useRef<SwiperType | null>(null);
  const router = useRouter();

  const goToCategory = (slug: string) => {
    router.push(`/menu#${slug}`);
  };

  return (
    <section className="relative z-0 w-full px-4 md:px-10 pt-8 pb-6 bg-[#F2F2F2] ">
      <div className="flex items-start justify-between mb-6">
        <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-gray-900 border-b-[3px] border-[#E4002B] pb-1 inline-block">
          EXPLORE MENU
        </h2>
        <button onClick={() => router.push("/menu")} className="text-xs font-black uppercase tracking-widest text-gray-900 hover:text-[#E4002B] transition-colors mt-1">
          VIEW ALL
        </button>
      </div>

      <div className="relative">
        <button
          onClick={() => swiperRef.current?.slidePrev()}
          className="absolute -left-4 md:-left-6 top-[70px] z-10 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center text-[#E4002B] hover:bg-[#E4002B] hover:text-white transition-colors"
          aria-label="Previous"
        >
          <ChevronLeft size={18} />
        </button>

        <Swiper
          modules={[Navigation]}
          onSwiper={(s) => { swiperRef.current = s; }}
          spaceBetween={16}
          slidesPerView={2.3}
          breakpoints={{
            480: { slidesPerView: 3 },
            640: { slidesPerView: 3.5 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
          }}
          className="!pb-4"
        >
          {CATEGORIES.map((cat) => (
            <SwiperSlide key={cat.slug}>
              <div
                onClick={() => goToCategory(cat.slug)}
                className="flex flex-col items-center cursor-pointer group"
              >
                <div className="w-[130px] h-[130px] md:w-[160px] md:h-[160px] rounded-full bg-[#F0F0F0] overflow-hidden flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow border border-gray-200">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="mt-3 text-sm font-semibold text-gray-800 text-center leading-tight max-w-[130px]">
                  {cat.name}
                </p>
                <div className="mt-1.5 w-8 h-[2px] bg-[#E4002B]" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          onClick={() => swiperRef.current?.slideNext()}
          className="absolute -right-4 md:-right-6 top-[70px] z-10 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center text-[#E4002B] hover:bg-[#E4002B] hover:text-white transition-colors"
          aria-label="Next"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
