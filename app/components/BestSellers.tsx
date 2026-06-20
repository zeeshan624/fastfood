"use client";
import { useRef, useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight, Heart, ShoppingCart } from "lucide-react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import ItemModal from "./ItemModal";

type Item = { _id: string; name: string; description: string; price: number; imageUrl: string; category: string; order: number };

export default function BestSellers() {
  const [items, setItems] = useState<Item[]>([]);
  const [modalItem, setModalItem] = useState<Item | null>(null);
  const swiperRef = useRef<SwiperType | null>(null);

  useEffect(() => {
    fetch("/api/menu-items?category=best-sellers")
      .then(r => r.json())
      .then(data => { if (Array.isArray(data)) setItems(data.sort((a, b) => a.order - b.order)); })
      .catch(() => {});
  }, []);

  if (!items.length) return null;

  return (
    <section className="px-4 md:px-10 pt-4 pb-8 bg-[#F2F2F2]">
      <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-gray-900 border-b-[3px] border-[#E4002B] pb-1 inline-block mb-5">
        BEST SELLERS
      </h2>

      <div className="relative px-1">
        <button onClick={() => swiperRef.current?.slidePrev()}
          className="absolute -left-2 top-[65px] z-10 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center text-[#E4002B] hover:bg-[#E4002B] hover:text-white transition-colors">
          <ChevronLeft size={16} />
        </button>

        <Swiper modules={[Navigation]} onSwiper={s => { swiperRef.current = s; }}
          spaceBetween={12} slidesPerView={2.2}
          breakpoints={{ 480: { slidesPerView: 2.5 }, 640: { slidesPerView: 3 }, 768: { slidesPerView: 3.5 }, 1024: { slidesPerView: 4 } }}
          className="!pb-2">
          {items.map(item => (
            <SwiperSlide key={item._id}>
              <div
                onClick={() => setModalItem(item)}
                className="bg-white rounded-sm shadow-sm border border-gray-100 overflow-hidden cursor-pointer group hover:shadow-md transition-shadow h-full"
              >
                <div className="flex items-center justify-between px-3 pt-3 mb-1">
                  <div className="flex gap-[3px]">
                    {[0, 1, 2].map(i => <span key={i} className="w-3.5 h-[4px] bg-[#E4002B] rounded-sm" />)}
                  </div>
                  <Heart size={14} className="text-gray-300 hover:text-[#E4002B] transition-colors" />
                </div>

                <div className="relative">
                  <div className="absolute top-2 right-0 z-10 bg-[#E4002B] text-white font-black px-3 py-1 flex items-baseline gap-[2px]"
                    style={{ clipPath: "polygon(8px 0%, 100% 0%, 100% 100%, 0% 100%)" }}>
                    <span className="text-[10px] font-semibold">Rs</span>
                    <span className="text-base">{item.price}</span>
                  </div>
                  <div className="h-[140px] overflow-hidden bg-[#FFF8F0] mx-3 rounded-sm">
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                </div>

                <div className="px-3 pt-2 pb-3">
                  <h3 className="text-sm font-black text-gray-900 leading-tight mb-1">{item.name}</h3>
                  <p className="text-[10px] text-gray-500 leading-snug line-clamp-2 mb-2">{item.description}</p>
                  <button
                    onClick={(e) => { e.stopPropagation(); setModalItem(item); }}
                    className="w-full bg-[#E4002B] hover:bg-[#c0001f] text-white text-[10px] font-black uppercase tracking-wider py-1.5 rounded-sm transition-colors flex items-center justify-center gap-1"
                  >
                    <ShoppingCart size={11} /> + ADD TO BUCKET
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button onClick={() => swiperRef.current?.slideNext()}
          className="absolute -right-2 top-[65px] z-10 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center text-[#E4002B] hover:bg-[#E4002B] hover:text-white transition-colors">
          <ChevronRight size={16} />
        </button>
      </div>

      {modalItem && <ItemModal item={modalItem} onClose={() => setModalItem(null)} />}
    </section>
  );
}
