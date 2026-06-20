// "use client";

// import { useRef } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation } from "swiper/modules";
// import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
// import type { Swiper as SwiperType } from "swiper";
// import "swiper/css";

// // ─── Data ──────────────────────────────────────────────────────────────────────

// const topDeals = [
//   {
//     id: 1,
//     name: "Bundle Combo 2",
//     description: "An ultimate meal for the fam. It includes 4 zinger burger + 4 piece and crispy...",
//     price: 310,
//     image: "https://placehold.co/220x160/fff8f0/c0392b?text=Bundle+Combo+2",
//   },
//   {
//     id: 2,
//     name: "Value Bucket",
//     description: "1 piece of our signature crispy fried chicken, hand breaded in house. so so...",
//     price: 770,
//     image: "https://placehold.co/220x160/fff8f0/c0392b?text=Value+Bucket",
//   },
//   {
//     id: 3,
//     name: "Deluxe Filler 9 Tbs",
//     description: "4 boneless strips, regular sides, 1 zips Cookies share a crunchi and a drink",
//     price: 650,
//     image: "https://placehold.co/220x160/fff8f0/c0392b?text=Deluxe+Filler+9",
//   },
//   {
//     id: 4,
//     name: "Dinner Share Box",
//     description: "The irresistible combo of 7 signature zinger + 1 pcs res a crispy chicken + ...",
//     price: 670,
//     image: "https://placehold.co/220x160/fff8f0/c0392b?text=Dinner+Share+Box",
//   },
//   {
//     id: 5,
//     name: "Family Feast",
//     description: "A complete meal for the whole family with extra crispy chicken and sides.",
//     price: 1200,
//     image: "https://placehold.co/220x160/fff8f0/c0392b?text=Family+Feast",
//   },
// ];

// const promoCards = [
//   {
//     id: 1,
//     bg: "bg-[#E4002B]",
//     textColor: "text-white",
//     tag: "TAP IT. GRAB IT. CRUNCH IT.",
//     title: "PICKUP\nMADE\nEASY",
//     titleColor: "text-white",
//     image: "https://placehold.co/100x140/c0392b/fff?text=Fast Food+Bag",
//     imageAlt: "Fast Food Pickup Bag",
//     cta: null,
//   },
//   {
//     id: 2,
//     bg: "bg-black",
//     textColor: "text-white",
//     tag: "Your",
//     title: "VALUE\nBUCKET",
//     titleColor: "text-white",
//     subtitle: "HOLDS MORE THAN\nCRISPY CHICKEN",
//     badge: "RS.50",
//     badgeLabel: "ORDER NOW TO\nCONTRIBUTE",
//     image: "https://placehold.co/140x120/1a1a1a/fff?text=Value+Bucket",
//     imageAlt: "Value Bucket",
//     cta: null,
//   },
//   {
//     id: 3,
//     bg: "bg-black",
//     textColor: "text-white",
//     title: "CRISPY\nCRA",
//     titleSuffix: "KINGS?",
//     image: "https://placehold.co/120x160/1a1a1a/fff?text=App+Screen",
//     imageAlt: "Fast Food App",
//     cta: "DOWNLOAD\nTHE Fast Food APP",
//     ctaStores: true,
//   },
//   {
//     id: 4,
//     bg: "bg-white",
//     textColor: "text-gray-800",
//     title: "CRAVINGS\nHAVE NO\nLIMITS",
//     image: "https://placehold.co/140x100/fff8f0/c0392b?text=Cravings",
//     imageAlt: "Cravings",
//     description: "Adding 11 herbs and spices. Explore our menu and add items to your cart.",
//     cta: "EXPLORE MENU",
//     ctaRed: true,
//   },
// ];

// const footerLinks = [
//   {
//     col: [
//       { label: "About Us" },
//       { label: "Miras Shook" },
//       { label: "Miras Shook - Scholarship" },
//       { label: "Privacy Policy" },
//       { label: "Careers" },
//     ],
//   },
//   {
//     col: [
//       { label: "Contact Us" },
//       { label: "Store Locator" },
//       { label: "Track Order" },
//     ],
//   },
//   {
//     col: [
//       { label: "Terms & Conditions" },
//     ],
//   },
// ];

// // ─── Deal Card ─────────────────────────────────────────────────────────────────
// function DealCard({
//   name,
//   description,
//   image,
// }: {
//   name: string;
//   description: string;
//   price: number;
//   image: string;
// }) {
//   return (
//     <div className="bg-white border border-gray-100 rounded-sm shadow-sm overflow-hidden cursor-pointer group hover:shadow-md transition-shadow">
//       {/* Top: stripes + wishlist */}
//       <div className="flex items-center justify-between px-3 pt-3 mb-1">
//         <div className="flex gap-[3px]">
//           <span className="w-3.5 h-[4px] bg-[#E4002B] rounded-sm" />
//           <span className="w-3.5 h-[4px] bg-[#E4002B] rounded-sm" />
//           <span className="w-3.5 h-[4px] bg-[#E4002B] rounded-sm" />
//         </div>
//         <Heart size={14} className="text-gray-300 hover:text-[#E4002B] transition-colors" />
//       </div>

//       {/* Image */}
//       <div className="h-[130px] overflow-hidden bg-[#FFF8F0] mx-3 rounded-sm">
//         <img
//           src={image}
//           alt={name}
//           className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
//         />
//       </div>

//       {/* Content */}
//       <div className="px-3 pt-2 pb-3">
//         <h3 className="text-sm font-black text-gray-900 leading-tight mb-1">{name}</h3>
//         <p className="text-[10px] text-gray-500 leading-snug line-clamp-2 mb-2">{description}</p>
//         <button className="w-full bg-[#E4002B] hover:bg-[#c0001f] text-white text-[10px] font-black uppercase tracking-wider py-1.5 rounded-sm transition-colors">
//           + ADD TO DISCOUNT
//         </button>
//       </div>
//     </div>
//   );
// }

// // ─── Top Deals Section ─────────────────────────────────────────────────────────
// function TopDeals() {
//   const swiperRef = useRef<SwiperType | null>(null);

//   return (
//     <section className="px-4 md:px-10 pt-6 pb-4 bg-[#F2F2F2]">
//       <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-gray-900 border-b-[3px] border-[#E4002B] pb-1 inline-block mb-5">
//         TOP DEALS
//       </h2>

//       <div className="relative px-1">
//         <button
//           onClick={() => swiperRef.current?.slidePrev()}
//           className="absolute -left-2 top-[65px] z-10 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center text-[#E4002B] hover:bg-[#E4002B] hover:text-white transition-colors"
//           aria-label="Previous"
//         >
//           <ChevronLeft size={16} />
//         </button>

//         <Swiper
//           modules={[Navigation]}
//           onSwiper={(s) => { swiperRef.current = s; }}
//           spaceBetween={12}
//           slidesPerView={2.2}
//           breakpoints={{
//             480: { slidesPerView: 2.5 },
//             640: { slidesPerView: 3 },
//             768: { slidesPerView: 3.5 },
//             1024: { slidesPerView: 4 },
//           }}
//           className="!pb-2"
//         >
//           {topDeals.map((deal) => (
//             <SwiperSlide key={deal.id}>
//               <DealCard {...deal} />
//             </SwiperSlide>
//           ))}
//         </Swiper>

//         <button
//           onClick={() => swiperRef.current?.slideNext()}
//           className="absolute -right-2 top-[65px] z-10 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center text-[#E4002B] hover:bg-[#E4002B] hover:text-white transition-colors"
//           aria-label="Next"
//         >
//           <ChevronRight size={16} />
//         </button>
//       </div>
//     </section>
//   );
// }

// // ─── Promo Grid (4 squares) ────────────────────────────────────────────────────
// function PromoGrid() {
//   return (
//     <section className="px-4 md:px-10 py-4 bg-[#F2F2F2]">
//       <div className="grid grid-cols-2 gap-3">

//         {/* Card 1: Pickup Made Easy - Red */}
//         <div className="bg-[#E4002B] rounded-sm overflow-hidden flex items-center justify-between p-4 min-h-[150px]">
//           <div className="flex-1">
//             <p className="text-white text-[9px] font-semibold uppercase tracking-wider leading-tight mb-2 opacity-90">
//               TAP IT. GRAB IT. CRUNCH IT.
//             </p>
//             <h3 className="text-white font-black text-xl leading-none uppercase">
//               PICKUP<br />MADE<br />EASY
//             </h3>
//           </div>
//           <div className="w-[70px] shrink-0">
//             <img
//               src="https://placehold.co/70x100/c0392b/fff?text=Bag"
//               alt="Fast Food Bag"
//               className="w-full h-auto object-contain"
//             />
//           </div>
//         </div>

//         {/* Card 2: Value Bucket - Black */}
//         <div className="bg-black rounded-sm overflow-hidden flex items-end justify-between p-4 min-h-[150px] relative">
//           <div className="flex-1 z-10">
//             <p className="text-white text-[10px] italic font-light leading-none mb-1">Your</p>
//             <h3 className="text-white font-black text-lg leading-none uppercase mb-1">
//               VALUE<br />BUCKET
//             </h3>
//             <p className="text-white text-[9px] font-semibold uppercase leading-tight opacity-80 mb-2">
//               HOLDS MORE THAN<br />CRISPY CHICKEN
//             </p>
//             <div className="flex items-center gap-2">
//               <span className="bg-[#E4002B] text-white text-xs font-black px-2 py-0.5 rounded-sm">
//                 RS.50
//               </span>
//               <p className="text-white text-[8px] font-bold uppercase leading-tight">
//                 ORDER NOW TO<br />CONTRIBUTE
//               </p>
//             </div>
//           </div>
//           <div className="w-[80px] shrink-0">
//             <img
//               src="https://placehold.co/80x100/1a1a1a/fff?text=Bucket"
//               alt="Value Bucket"
//               className="w-full h-auto object-contain"
//             />
//           </div>
//         </div>

//         {/* Card 3: Crispy Cravings App - Black */}
//         <div className="bg-black rounded-sm overflow-hidden p-4 min-h-[150px] flex items-end justify-between relative">
//           <div className="flex-1 z-10">
//             <h3 className="text-[#E4002B] font-black text-2xl leading-none uppercase">
//               CRISPY<br />CRA
//               <span className="text-white">KINGS?</span>
//             </h3>
//             <div className="mt-3 flex gap-1.5">
//               <div className="bg-black border border-gray-600 rounded-sm px-2 py-1 flex items-center gap-1">
//                 <svg viewBox="0 0 24 24" className="w-3 h-3 fill-white"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
//                 <span className="text-white text-[8px] font-semibold">App Store</span>
//               </div>
//               <div className="bg-black border border-gray-600 rounded-sm px-2 py-1 flex items-center gap-1">
//                 <svg viewBox="0 0 24 24" className="w-3 h-3 fill-white"><path d="M3 20.5v-17c0-.83.94-1.3 1.6-.8l14 8.5c.6.36.6 1.24 0 1.6l-14 8.5c-.66.5-1.6.03-1.6-.8z"/></svg>
//                 <span className="text-white text-[8px] font-semibold">Google Play</span>
//               </div>
//             </div>
//           </div>
//           <div className="w-[60px] shrink-0">
//             <img
//               src="https://placehold.co/60x120/1a1a1a/fff?text=App"
//               alt="Fast Food App"
//               className="w-full h-auto object-contain"
//             />
//           </div>
//         </div>

//         {/* Card 4: Cravings Have No Limits - White */}
//         <div className="bg-white rounded-sm overflow-hidden p-4 min-h-[150px] flex flex-col justify-between border border-gray-100">
//           <div className="flex items-start justify-between">
//             <div>
//               <div className="bg-[#E4002B] text-white text-[9px] font-black uppercase px-2 py-0.5 inline-block mb-2 rounded-sm">
//                 CRAVINGS<br />HAVE NO<br />LIMITS
//               </div>
//             </div>
//             <div className="w-[80px] shrink-0">
//               <img
//                 src="https://placehold.co/80x70/fff8f0/c0392b?text=Food"
//                 alt="Cravings"
//                 className="w-full h-auto object-contain"
//               />
//             </div>
//           </div>
//           <div>
//             <p className="text-gray-600 text-[10px] leading-snug mb-3">
//               Adding 11 herbs and spices. Explore our menu and add items to your cart.
//             </p>
//             <button className="bg-[#E4002B] hover:bg-[#c0001f] text-white text-[10px] font-black uppercase tracking-wider px-4 py-1.5 rounded-sm transition-colors">
//               EXPLORE MENU
//             </button>
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// }

// // ─── Footer ────────────────────────────────────────────────────────────────────
// function Footer() {
//   return (
//     <footer className="bg-white border-t border-gray-200 pt-8 pb-4 px-4 md:px-10">
//       {/* Fast Food Logo + Socials */}
//       <div className="flex flex-col items-center mb-6">
//         <span
//           className="font-black italic text-[#E4002B] text-3xl mb-3"
//           style={{ fontFamily: "Arial Black, Arial, sans-serif" }}
//         >
//           Party Fast Food
//         </span>
//         <div className="flex gap-4">
//           {/* YouTube */}
//           <a href="#" className="w-7 h-7 bg-[#E4002B] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity">
//             <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white">
//               <path d="M23.5 6.2s-.3-1.9-1.1-2.7c-1.1-1.1-2.3-1.1-2.8-1.2C16.7 2 12 2 12 2s-4.7 0-7.6.3c-.6.1-1.8.1-2.8 1.2C.8 4.3.5 6.2.5 6.2S.2 8.4.2 10.6v2.1c0 2.2.3 4.4.3 4.4s.3 1.9 1.1 2.7c1.1 1.1 2.5 1.1 3.1 1.2C6.8 21.2 12 21.2 12 21.2s4.7 0 7.6-.3c.6-.1 1.8-.1 2.8-1.2.8-.8 1.1-2.7 1.1-2.7s.3-2.2.3-4.4v-2.1c-.1-2.2-.3-4.4-.3-4.4zm-13.9 9V8.8l7.5 3.2-7.5 3.2z"/>
//             </svg>
//           </a>
//           {/* Instagram */}
//           <a href="#" className="w-7 h-7 bg-[#E4002B] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity">
//             <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white">
//               <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
//             </svg>
//           </a>
//           {/* Facebook */}
//           <a href="#" className="w-7 h-7 bg-[#E4002B] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity">
//             <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white">
//               <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
//             </svg>
//           </a>
//         </div>
//       </div>

//       {/* Links grid */}
//       <div className="grid grid-cols-3 gap-4 mb-6 max-w-lg mx-auto">
//         {footerLinks.map((group, i) => (
//           <div key={i} className="flex flex-col gap-2">
//             {group.col.map((link) => (
//               <a
//                 key={link.label}
//                 href="#"
//                 className="text-[11px] text-gray-600 hover:text-[#E4002B] transition-colors leading-tight"
//               >
//                 {link.label}
//               </a>
//             ))}
//           </div>
//         ))}
//       </div>

//       {/* App Store Badges */}
//       <div className="flex justify-end gap-2 mb-4">
//         <a href="#" className="flex items-center gap-1.5 bg-black text-white rounded px-3 py-1.5 hover:bg-gray-800 transition-colors">
//           <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white shrink-0"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
//           <div>
//             <p className="text-[8px] opacity-70 leading-none">Download on the</p>
//             <p className="text-xs font-bold leading-none">App Store</p>
//           </div>
//         </a>
//         <a href="#" className="flex items-center gap-1.5 bg-black text-white rounded px-3 py-1.5 hover:bg-gray-800 transition-colors">
//           <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white shrink-0"><path d="M3.18 23.76c.3.17.64.22.99.14l12.82-7.4-2.79-2.79-11.02 10.05zm-1.49-20.3C1.43 3.83 1.5 4.2 1.5 4.6v14.8c0 .4.07.77.19 1.14L14.38 12 1.69 3.46zM20.1 10.37l-2.8-1.62L14.38 12l2.92 2.92 2.8-1.62c.8-.46.8-1.79 0-2.93zM4.17.24L17 7.64 14.38 12 3.36.93C3.7.44 4.02.07 4.17.24z"/></svg>
//           <div>
//             <p className="text-[8px] opacity-70 leading-none">Get it on</p>
//             <p className="text-xs font-bold leading-none">Google Play</p>
//           </div>
//         </a>
//       </div>

//       {/* Bottom bar */}
//       <div className="border-t border-gray-100 pt-3 flex flex-col md:flex-row items-center justify-between gap-2">
//         <p className="text-[10px] text-gray-400">2026 Fast Food. All rights reserved</p>
//         <p className="text-[10px] text-gray-400">
//           Powered by{" "}
//           <a href="#" className="text-[#E4002B] hover:underline font-semibold">
//             Grapelot Technology Solutions
//           </a>
//         </p>
//       </div>
//     </footer>
//   );
// }

// // ─── Main Export ───────────────────────────────────────────────────────────────
// export default function TopDealsAndFooter() {
//   return (
//     <>
//       <TopDeals />
//       <PromoGrid />
//       <Footer />
//     </>
//   );
// }
