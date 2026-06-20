"use client";
import { useRef, useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Swiper as SwiperType } from "swiper";
import { useRouter } from "next/navigation";
import "swiper/css";
import ExploreMenu from "./components/ExploreMenu";
import BestSellers from "./components/BestSellers";
import TopDeals from "./components/TopDeals";
import PromoCards from "./components/PromoCards";

type Slide = { _id: string; title: string; imageUrl: string };

export default function HomePage() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [slides, setSlides] = useState<Slide[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/hero-slides")
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) setSlides(data);
      })
      .catch(() => {});
  }, []);

  const defaultSlides = [
    { _id: "1", title: "Slide 1", imageUrl: "https://placehold.co/1400x500/E4002B/fff?text=Fast Food+Pakistan" },
    { _id: "2", title: "Slide 2", imageUrl: "https://placehold.co/1400x500/111/fff?text=Order+Online" },
    { _id: "3", title: "Slide 3", imageUrl: "https://placehold.co/1400x500/E4002B/fff?text=Best+Deals" },
  ];

  const displaySlides = slides.length > 0 ? slides : defaultSlides;

  return (
    <div style={{ width: "100%" }}>
      {/* Hero Slider — explicit inline height on every nested level so Swiper
          (which needs concrete pixel heights, not just className) always renders */}
<section style={{ position: "relative", width: "100%", overflow: "hidden", background: "#111" }}>
  <Swiper
    modules={[Navigation, Autoplay]}
    onSwiper={(swiper) => { swiperRef.current = swiper; }}
    autoplay={{ delay: 3500, disableOnInteraction: false }}
    loop
    style={{ width: "100%" }}
  >
    {displaySlides.map(slide => (
      <SwiperSlide key={slide._id}>
        <div
          onClick={() => router.push("/menu")}
          style={{ cursor: "pointer", lineHeight: 0 }}
        >
          <img
            src={slide.imageUrl}
            alt={slide.title}
            style={{
              width: "100%",
              height: "auto",        // ← image apni natural height rakhe
              display: "block",
              maxHeight: "528px",    // ← desktop par max height
            }}
          />
        </div>
      </SwiperSlide>
    ))}
  </Swiper>

  {/* Nav buttons */}
  <button
    onClick={(e) => { e.stopPropagation(); swiperRef.current?.slidePrev(); }}
    style={{
      position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)",
      zIndex: 10, borderRadius: "999px", background: "rgba(0,0,0,0.5)",
      padding: "10px", color: "white", border: "none", cursor: "pointer",
    }}
    aria-label="Previous Slide"
  >
    <ChevronLeft size={20} />
  </button>
  <button
    onClick={(e) => { e.stopPropagation(); swiperRef.current?.slideNext(); }}
    style={{
      position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
      zIndex: 10, borderRadius: "999px", background: "rgba(0,0,0,0.5)",
      padding: "10px", color: "white", border: "none", cursor: "pointer",
    }}
    aria-label="Next Slide"
  >
    <ChevronRight size={20} />
  </button>
</section>

      {/* Explore Menu — category circles, link to /menu#category */}
      <ExploreMenu />

      {/* Best Sellers — opens Add to Bucket modal on click */}
      <BestSellers />

      {/* Top Deals — opens Add to Bucket modal on click */}
      <TopDeals />

      {/* Promo Cards — Crispy Cravings + Cravings Have No Limits */}
      <PromoCards />
    </div>
  );
}
