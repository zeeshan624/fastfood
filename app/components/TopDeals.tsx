"use client";
import { useRef, useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import ItemModal from "./ItemModal";

type Item = {
  _id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  order: number;
};

export default function TopDeals() {
  const [items, setItems] = useState<Item[]>([]);
  const [modalItem, setModalItem] = useState<Item | null>(null);
  const swiperRef = useRef<SwiperType | null>(null);

  useEffect(() => {
    fetch("/api/menu-items?category=top-deals")
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data)) setItems(data.sort((a, b) => a.order - b.order));
      })
      .catch(() => {});
  }, []);

  if (!items.length) return null;

  return (
    <section className="px-4 md:px-10 pt-4 pb-8 bg-[#F2F2F2]">
      <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-gray-900 border-b-[3px] border-[#E4002B] pb-1 inline-block mb-5">
        TOP DEALS
      </h2>

      <div className="relative">
        {/* Prev button */}
        <button
          onClick={() => swiperRef.current?.slidePrev()}
          className="absolute -left-3 top-[120px] z-10 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center text-[#E4002B] hover:bg-[#E4002B] hover:text-white transition-colors"
        >
          <ChevronLeft size={16} />
        </button>

        <Swiper
          modules={[Navigation]}
          onSwiper={s => { swiperRef.current = s; }}
          spaceBetween={12}
          slidesPerView={1.3}
          breakpoints={{
            480: { slidesPerView: 1.6 },
            640: { slidesPerView: 2.2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          className="!pb-2 [&_.swiper-slide]:h-auto"
        >
          {items.map(item => (
            <SwiperSlide key={item._id} className="!h-auto">
              <div
                onClick={() => setModalItem(item)}
                className="bg-white rounded-sm shadow-sm border border-gray-100 overflow-hidden cursor-pointer group hover:shadow-md transition-shadow flex flex-col h-full"
              >
                {/* Image area — full width, stripes + heart overlaid */}
                <div className="relative h-[200px] w-full overflow-hidden bg-[#FFF8F0]">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* Stripes top-left */}
                  <div className="absolute top-3 left-3 flex gap-[4px]">
                    {[0, 1, 2].map(i => (
                      <span key={i} className="w-5 h-[6px] bg-[#E4002B] rounded-sm" />
                    ))}
                  </div>
                  {/* Heart top-right */}
                  <button
                    onClick={e => e.stopPropagation()}
                    className="absolute top-2.5 right-3"
                  >
                    <Heart size={18} className="text-gray-300 hover:text-[#E4002B] transition-colors drop-shadow" />
                  </button>
                </div>

                {/* Text content */}
                <div className="px-4 pt-3 pb-4 flex flex-col flex-1">
                  <h3 className="text-base font-black text-gray-900 leading-tight mb-1.5">
                    {item.name}
                  </h3>
                  <p className="text-xs text-gray-500 leading-snug line-clamp-2 mb-3 flex-1">
                    {item.description}
                  </p>
                  <p className="text-sm font-black text-gray-900 mb-3">Rs {item.price}</p>
                  <button
                    onClick={e => { e.stopPropagation(); setModalItem(item); }}
                    className="w-full bg-[#E4002B] hover:bg-[#c0001f] text-white text-xs font-black uppercase tracking-wider py-2.5 rounded-sm transition-colors"
                  >
                    + ADD TO BUCKET
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Next button */}
        <button
          onClick={() => swiperRef.current?.slideNext()}
          className="absolute -right-3 top-[120px] z-10 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center text-[#E4002B] hover:bg-[#E4002B] hover:text-white transition-colors"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {modalItem && <ItemModal item={modalItem} onClose={() => setModalItem(null)} />}
    </section>
  );
}
