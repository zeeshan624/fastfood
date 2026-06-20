"use client";
import Link from "next/link";

const footerLinksCol1 = [
  { label: "About Us", href: "#" },


  { label: "Privacy Policy", href: "#" },
  { label: "Careers", href: "#" },
];

const footerLinksCol2 = [
  { label: "Contact Us", href: "#" },
  { label: "Store Locator", href: "#" },
  { label: "Track Order", href: "#" },
];

const footerLinksCol3 = [
  { label: "Terms & Conditions", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-[#F2F2F2] border-t border-gray-200 w-full px-4 md:px-10 py-10">
      {/* Logo + Social — centered */}
      <div className="flex flex-col items-center mb-10">
        <span
          className="font-black italic text-[#E4002B] text-3xl mb-4"
          style={{ fontFamily: "Arial Black, Arial, sans-serif" }}
        >
          Fast Food
        </span>
        <div className="flex gap-3">
          <a href="#" className="w-9 h-9 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-gray-700">
              <path d="M23.5 6.2s-.3-1.9-1.1-2.7c-1.1-1.1-2.3-1.1-2.8-1.2C16.7 2 12 2 12 2s-4.7 0-7.6.3c-.6.1-1.8.1-2.8 1.2C.8 4.3.5 6.2.5 6.2S.2 8.4.2 10.6v2.1c0 2.2.3 4.4.3 4.4s.3 1.9 1.1 2.7c1.1 1.1 2.5 1.1 3.1 1.2C6.8 21.2 12 21.2 12 21.2s4.7 0 7.6-.3c.6-.1 1.8-.1 2.8-1.2.8-.8 1.1-2.7 1.1-2.7s.3-2.2.3-4.4v-2.1c-.1-2.2-.3-4.4-.3-4.4zm-13.9 9V8.8l7.5 3.2-7.5 3.2z" />
            </svg>
          </a>
          <a href="#" className="w-9 h-9 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-gray-700">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
          <a href="#" className="w-9 h-9 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-gray-700">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Links + App badges — 4 column grid, all centered alignment within their own column */}
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Column 1 */}
          <div className="flex flex-col gap-3 items-start">
            {footerLinksCol1.map(link => (
              <Link key={link.label} href={link.href} className="text-sm text-gray-700 hover:text-[#E4002B] transition-colors">
                {link.label}
              </Link>
            ))}
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-3 items-start">
            {footerLinksCol2.map(link => (
              <Link key={link.label} href={link.href} className="text-sm text-gray-700 hover:text-[#E4002B] transition-colors">
                {link.label}
              </Link>
            ))}
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-3 items-start">
            {footerLinksCol3.map(link => (
              <Link key={link.label} href={link.href} className="text-sm text-gray-700 hover:text-[#E4002B] transition-colors">
                {link.label}
              </Link>
            ))}
          </div>

          {/* Column 4 — App Store badges */}
          <div className="flex flex-col gap-2 items-start">
            <a href="#" className="flex items-center gap-1.5 bg-black text-white rounded px-3 py-1.5 hover:bg-gray-800 transition-colors">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white shrink-0">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div>
                <p className="text-[8px] opacity-70 leading-none">Download on the</p>
                <p className="text-xs font-bold leading-none">App Store</p>
              </div>
            </a>
            <a href="#" className="flex items-center gap-1.5 bg-black text-white rounded px-3 py-1.5 hover:bg-gray-800 transition-colors">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white shrink-0">
                <path d="M3.18 23.76c.3.17.64.22.99.14l12.82-7.4-2.79-2.79-11.02 10.05zm-1.49-20.3C1.43 3.83 1.5 4.2 1.5 4.6v14.8c0 .4.07.77.19 1.14L14.38 12 1.69 3.46zM20.1 10.37l-2.8-1.62L14.38 12l2.92 2.92 2.8-1.62c.8-.46.8-1.79 0-2.93zM4.17.24L17 7.64 14.38 12 3.36.93C3.7.44 4.02.07 4.17.24z" />
              </svg>
              <div>
                <p className="text-[8px] opacity-70 leading-none">Get it on</p>
                <p className="text-xs font-bold leading-none">Google Play</p>
              </div>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-200 pt-5 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-500">2026 Fast Food. All rights reserved</p>
          <p className="text-xs text-gray-500">
            Powered by{" "}
            <a href="#" className="text-[#E4002B] hover:underline font-semibold">
              Web Lab
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
