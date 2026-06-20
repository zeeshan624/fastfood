"use client";
import Link from "next/link";

export default function PromoCards() {
  return (
    <section className="bg-[#F2F2F2] w-full px-4 md:px-10 pt-4 pb-8">
      <div className="grid grid-cols-2 md:grid-cols-2 gap-4 max-w-5xl mx-auto">

        {/* Card 1: Crispy Cravings — black bg, solid color block instead of image */}
        <div className="bg-black rounded-sm overflow-hidden min-h-[220px] flex flex-col">
          <div className="flex-1 flex flex-col justify-center px-6 py-6">
            <h3 className="text-[#E4002B] font-black text-3xl md:text-4xl leading-[1.05] uppercase">
              CRISPY
            </h3>
            <h3 className="font-black text-3xl md:text-4xl leading-[1.05] uppercase">
              <span className="text-[#E4002B]">CRA</span>
              <span className="text-white">VINGS?</span>
            </h3>
          </div>
          <div className="bg-[#1a1a1a] px-6 py-4 flex items-center gap-3">
            <div className="bg-black border border-gray-600 rounded-sm px-3 py-1.5 flex items-center gap-1.5 shrink-0">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white shrink-0">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <span className="text-white text-[10px] font-semibold">App Store</span>
            </div>
            <span className="text-white text-xs font-black uppercase leading-tight">
              DOWNLOAD<br />THE Fast Food APP
            </span>
          </div>
        </div>

        {/* Card 2: Cravings Have No Limits — white card */}
        <div className="bg-white rounded-sm overflow-hidden min-h-[220px] flex flex-col items-center justify-center text-center p-6 border border-gray-100">
          {/* Color block badge instead of image */}
          <div className="bg-[#E4002B] rounded-sm px-5 py-3 mb-4">
            <p className="text-white font-black text-lg uppercase leading-tight">
              CRAVINGS<br />HAVE NO<br />LIMITS!
            </p>
          </div>
          <p className="text-sm text-gray-700 leading-snug mb-4 max-w-xs">
            Adding 11 herbs and spices. Explore our menu and add items to your cart.
          </p>
          <Link
            href="/menu"
            className="bg-[#E4002B] hover:bg-[#c0001f] text-white text-xs font-black uppercase tracking-wider px-6 py-2.5 rounded-sm transition-colors"
          >
            EXPLORE MENU
          </Link>
        </div>

          {/* Card 1: Crispy Cravings — black bg, solid color block instead of image */}
        <div className="bg-black rounded-sm overflow-hidden min-h-[220px] flex flex-col">
          <div className="flex-1 flex flex-col justify-center px-6 py-6">
            <h3 className="text-[#E4002B] font-black text-3xl md:text-4xl leading-[1.05] uppercase">
              CRISPY
            </h3>
            <h3 className="font-black text-3xl md:text-4xl leading-[1.05] uppercase">
              <span className="text-[#E4002B]">CRA</span>
              <span className="text-white">VINGS?</span>
            </h3>
          </div>
          <div className="bg-[#1a1a1a] px-6 py-4 flex items-center gap-3">
            <div className="bg-black border border-gray-600 rounded-sm px-3 py-1.5 flex items-center gap-1.5 shrink-0">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white shrink-0">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <span className="text-white text-[10px] font-semibold">App Store</span>
            </div>
            <span className="text-white text-xs font-black uppercase leading-tight">
              DOWNLOAD<br />THE Fast Food APP
            </span>
          </div>
        </div>

        {/* Card 2: Cravings Have No Limits — white card */}
        <div className="bg-white rounded-sm overflow-hidden min-h-[220px] flex flex-col items-center justify-center text-center p-6 border border-gray-100">
          {/* Color block badge instead of image */}
          <div className="bg-[#E4002B] rounded-sm px-5 py-3 mb-4">
            <p className="text-white font-black text-lg uppercase leading-tight">
              CRAVINGS<br />HAVE NO<br />LIMITS!
            </p>
          </div>
          <p className="text-sm text-gray-700 leading-snug mb-4 max-w-xs">
            Adding 11 herbs and spices. Explore our menu and add items to your cart.
          </p>
          <Link
            href="/menu"
            className="bg-[#E4002B] hover:bg-[#c0001f] text-white text-xs font-black uppercase tracking-wider px-6 py-2.5 rounded-sm transition-colors"
          >
            EXPLORE MENU
          </Link>
        </div>
      </div>
    </section>
  );
}
