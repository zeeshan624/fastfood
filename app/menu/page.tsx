"use client";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import Link from "next/link";
import ItemModal from "@/app/components/ItemModal";

type Item = {
  _id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  order: number;
};

const CATEGORY_CONFIG = [
  { slug: "all", title: "View All" },
  { slug: "mex-it-up", title: "Let's Mex It Up" },
  { slug: "everyday-value", title: "Everyday Value" },
  { slug: "menu", title: "Ala-Carte-&-Combos" },
  { slug: "top-deals", title: "Signature-Boxes" },
  { slug: "sharing", title: "Sharing" },
  { slug: "best-sellers", title: "Snacks-&-Beverages" },
  { slug: "condiments", title: "Condiments" },
  { slug: "midnight", title: "Midnight (Start at 12 am)" },
];

// ── Item Card Component ──────────────────────────────────────────
function ItemCard({ item, onOpen }: { item: Item; onOpen: (item: Item) => void }) {
  return (
    <div
      onClick={() => onOpen(item)}
      className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden cursor-pointer group hover:shadow-xl transition-shadow duration-200 flex flex-col h-full"
    >
      <div className="relative overflow-hidden bg-gray-50 flex-shrink-0 h-48 sm:h-56 md:h-64">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button
          onClick={(e) => { e.stopPropagation(); }}
          className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-50 transition-colors"
        >
          <Heart size={18} className="text-[#E4002B] stroke-2" fill="none" />
        </button>
      </div>

      <div className="p-4 md:p-5 flex flex-col flex-grow">
        <h3 className="text-base md:text-lg font-black text-gray-900 mb-2 leading-snug">
          {item.name}
        </h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2 flex-grow leading-relaxed">
          {item.description}
        </p>
        <p className="text-lg md:text-xl font-black text-gray-900 mb-4">
          Rs {item.price}
        </p>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpen(item);
          }}
          className="w-full bg-[#E4002B] hover:bg-[#b8001a] text-white font-bold text-xs md:text-sm uppercase tracking-wider py-2.5 md:py-3 px-4 rounded transition-colors"
        >
          + ADD TO BUCKET
        </button>
      </div>
    </div>
  );
}

// ── Main ExploreMenu Component ───────────────────────────────────────
export default function ExploreMenu() {
  const [allItems, setAllItems] = useState<Item[]>([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [modalItem, setModalItem] = useState<Item | null>(null);
  const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    fetch("/api/menu-items")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setAllItems(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const itemsByCategory = (slug: string) =>
    allItems
      .filter((i) => i.category === slug)
      .sort((a, b) => a.order - b.order);

  const visibleCategories = CATEGORY_CONFIG.filter(
    (c) => itemsByCategory(c.slug).length > 0
  );

  const currentItems =
  activeCategory === "all"
    ? allItems.sort((a,b)=>a.order-b.order)
    : itemsByCategory(activeCategory);

  return (
    <section style={{ width: "100%", background: "white", paddingTop: "48px", paddingBottom: "56px" }} className="px-4 md:px-8">
      {/* Header — explicit inline spacing, guaranteed not to collapse */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", marginBottom: "40px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-gray-900 border-b-4 border-[#E4002B] pb-2 inline-block">
            EXPLORE MENU
          </h2>
          {/* Using next/link (not router.push) — most reliable navigation in Next.js */}
          <Link
            href="/menu"
            className="text-xs font-black uppercase tracking-widest text-gray-900 hover:text-[#E4002B] transition-colors"
          >
            VIEW ALL →
          </Link>
        </div>
      </div>

      {/* Category Tabs */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", marginBottom: "40px" }}>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {visibleCategories.map(({ slug, title }) => (
            <button
              key={slug}
              onClick={() => setActiveCategory(slug)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap ${
                activeCategory === slug
                  ? "bg-[#E4002B] text-white"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-[#E4002B] hover:text-[#E4002B]"
              }`}
            >
              {title}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", paddingTop: "8px" }}>
        {loading ? (
          <div className="flex justify-center py-32">
            <div className="w-12 h-12 border-4 border-[#E4002B] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : currentItems.length === 0 ? (
          <div className="text-center py-32">
            <p className="text-gray-400 font-semibold text-lg">
              Koi items nahi. Admin panel se add karein.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 lg:gap-5">
            {currentItems.map((item) => (
              <ItemCard
                key={item._id}
                item={item}
                onOpen={setModalItem}
              />
            ))}
          </div>
        )}
      </div>

      {modalItem && (
        <ItemModal item={modalItem} onClose={() => setModalItem(null)} />
      )}
    </section>
  );
}


