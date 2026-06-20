"use client";
import { useRef, useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight, Heart, ShoppingCart } from "lucide-react";
import type { Swiper as SwiperType } from "swiper";
import Link from "next/link";
import { useCart } from "../context/CartContext";
import "swiper/css";

type Item = { _id: string; name: string; description: string; price: number; imageUrl: string; category: string };

const SECTIONS = [
  { title: "MIDNIGHT (START AT 12 AM)", category: "midnight" },
  { title: "LET'S MEX IT UP", category: "mex-it-up" },
  { title: "EVERYDAY VALUE", category: "everyday-value" },
  { title: "ALA-CARTE-&-COMBOS", category: "menu" },
  { title: "SIGNATURE BOXES", category: "top-deals" },
  { title: "SHARING", category: "sharing" },
  { title: "SNACKS & BEVERAGES", category: "best-sellers" },
  { title: "CONDIMENTS", category: "condiments" },
];

function ItemCard({ item }: { item: Item }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    add({ _id: item._id, name: item.name, price: item.price, imageUrl: item.imageUrl });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <Link href={`/menu/${item._id}`}>
      <div className="bg-white rounded-sm shadow-sm border border-gray-100 overflow-hidden cursor-pointer group hover:shadow-md transition-shadow h-full flex flex-col">
        {/* Top stripe + heart */}
        <div className="flex items-center justify-between px-3 pt-3 mb-1">
          <div className="flex gap-[3px]">
            {[0,1,2].map(i => <span key={i} className="w-3.5 h-[4px] bg-[#E4002B] rounded-sm" />)}
          </div>
          <Heart size={14} className="text-gray-300 hover:text-[#E4002B] transition-colors" />
        </div>

        {/* Image + price */}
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

        {/* Info */}
        <div className="px-3 pt-2 pb-3 flex flex-col flex-1">
          <h3 className="text-sm font-black text-gray-900 leading-tight mb-1">{item.name}</h3>
          <p className="text-[10px] text-gray-500 leading-snug line-clamp-2 mb-2 flex-1">{item.description}</p>
          <button onClick={handleAdd}
            className={`w-full text-white text-[10px] font-black uppercase tracking-wider py-1.5 rounded-sm transition-colors flex items-center justify-center gap-1
              ${added ? "bg-green-600" : "bg-[#E4002B] hover:bg-[#c0001f]"}`}>
            <ShoppingCart size={11} />
            {added ? "ADDED!" : "+ ADD TO BUCKET"}
          </button>
        </div>
      </div>
    </Link>
  );
}

function CategorySection({ title, category }: { title: string; category: string }) {
  const [items, setItems] = useState<Item[]>([]);
  const swiperRef = useRef<SwiperType | null>(null);

  useEffect(() => {
    fetch(`/api/menu-items?category=${category}`)
      .then(r => r.json()).then(data => { if (Array.isArray(data)) setItems(data); }).catch(() => {});
  }, [category]);

  if (!items.length) return null;

  return (
    <section className="px-4 md:px-10 pt-6 pb-4">
      <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-gray-900 border-b-[3px] border-[#E4002B] pb-1 inline-block mb-5">
        {title}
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
            <SwiperSlide key={item._id}><ItemCard item={item} /></SwiperSlide>
          ))}
        </Swiper>
        <button onClick={() => swiperRef.current?.slideNext()}
          className="absolute -right-2 top-[65px] z-10 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center text-[#E4002B] hover:bg-[#E4002B] hover:text-white transition-colors">
          <ChevronRight size={16} />
        </button>
      </div>
    </section>
  );
}

export default function MenuSection() {
  return (
    <div className="bg-[#F2F2F2] w-full">
      {SECTIONS.map(({ title, category }) => (
        <CategorySection key={category} title={title} category={category} />
      ))}
    </div>
  );
}
