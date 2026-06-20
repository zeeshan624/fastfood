"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ShoppingCart, ArrowLeft, Flame, Leaf, Plus, Minus } from "lucide-react";
import { useCart } from "./../../context/CartContext";

type Item = {
  _id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  ingredients: string[];
  calories: number;
  category: string;
};

export default function MenuItemDetail() {
  const { id } = useParams();
  const router = useRouter();
  const { add, items: cartItems } = useCart();
  const [item, setItem] = useState<Item | null>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/menu-items/${id}`)
      .then(r => {
        if (!r.ok) { setNotFound(true); return null; }
        return r.json();
      })
      .then(data => { if (data) setItem(data); })
      .catch(() => setNotFound(true));
  }, [id]);

  // Loading
  if (!item && !notFound) {
    return (
      <div className="min-h-screen bg-[#F2F2F2] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#E4002B] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Not found
  if (notFound || !item) {
    return (
      <div className="min-h-screen bg-[#F2F2F2] flex flex-col items-center justify-center gap-4">
        <p className="text-gray-400 font-bold">Item nahi mila</p>
        <button onClick={() => router.back()}
          className="bg-[#E4002B] text-white px-6 py-2 rounded font-bold hover:bg-[#c0001f]">
          Wapas Jaein
        </button>
      </div>
    );
  }

  const cartItem = cartItems.find(i => i._id === item._id);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) {
      add({ _id: item._id, name: item.name, price: item.price, imageUrl: item.imageUrl });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="min-h-screen bg-[#F2F2F2]">
      <div className="max-w-2xl mx-auto">

        {/* Back button */}
        <button onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-[#E4002B] px-4 pt-4 pb-2 transition-colors">
          <ArrowLeft size={18} />
          <span className="text-sm font-semibold">Back</span>
        </button>

        {/* Image */}
        <div className="relative h-[260px] md:h-[340px] bg-[#FFF8F0] mx-4 rounded-sm overflow-hidden">
          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
          {/* Price badge */}
          <div
            className="absolute bottom-4 right-0 bg-[#E4002B] text-white font-black px-4 py-2 flex items-baseline gap-1"
            style={{ clipPath: "polygon(10px 0%, 100% 0%, 100% 100%, 0% 100%)" }}
          >
            <span className="text-sm">Rs</span>
            <span className="text-2xl">{item.price}</span>
          </div>
        </div>

        {/* Content card */}
        <div className="bg-white mx-4 mt-3 rounded-sm p-5 shadow-sm">

          {/* Category tag */}
          <span className="text-[10px] font-black uppercase tracking-widest text-[#E4002B] bg-red-50 px-2 py-0.5 rounded-sm">
            {item.category.replace(/-/g, " ")}
          </span>

          <h1 className="text-2xl font-black text-gray-900 mt-2 mb-2">{item.name}</h1>

          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            {item.description ||
              "Deliciously crafted with KFC's secret blend of 11 herbs and spices. Crispy on the outside, juicy on the inside — a taste you can't resist."}
          </p>

          {/* Badges */}
          <div className="flex gap-3 mb-4 flex-wrap">
            {item.calories > 0 && (
              <div className="flex items-center gap-1.5 bg-orange-50 px-3 py-1.5 rounded-sm">
                <Flame size={14} className="text-orange-500" />
                <span className="text-xs font-bold text-orange-700">{item.calories} kcal</span>
              </div>
            )}
            <div className="flex items-center gap-1.5 bg-green-50 px-3 py-1.5 rounded-sm">
              <Leaf size={14} className="text-green-600" />
              <span className="text-xs font-bold text-green-700">Halal Certified</span>
            </div>
          </div>

          {/* What's in the box */}
          <div className="border border-gray-100 rounded-sm p-3 mb-4 bg-gray-50">
            <p className="text-xs font-black uppercase tracking-wider text-gray-500 mb-2">
              What's in the box
            </p>
            <ul className="text-sm text-gray-700 space-y-1.5">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#E4002B] rounded-full shrink-0" />
                {item.name}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#E4002B] rounded-full shrink-0" />
                Regular Fries
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#E4002B] rounded-full shrink-0" />
                Pepsi 350ml
              </li>
            </ul>
          </div>

          {/* Ingredients */}
          {item.ingredients?.length > 0 && (
            <div className="mb-4">
              <p className="text-xs font-black uppercase tracking-wider text-gray-500 mb-2">
                Ingredients
              </p>
              <div className="flex flex-wrap gap-1.5">
                {item.ingredients.map((ing, i) => (
                  <span key={i} className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Already in cart notice */}
          {cartItem && (
            <p className="text-xs text-center text-gray-500 mb-2 bg-gray-50 py-1.5 rounded">
              ✓ Pehle se {cartItem.quantity} cart mein hain
            </p>
          )}

          {/* Qty + Add to cart */}
          <div className="flex items-center gap-3 mt-2">
            <div className="flex items-center border-2 border-gray-200 rounded-sm overflow-hidden">
              <button
                onClick={() => setQty(q => Math.max(1, q - 1))}
                className="px-3 py-2.5 text-gray-600 hover:bg-gray-100 font-bold text-lg transition-colors"
              >
                <Minus size={16} />
              </button>
              <span className="px-4 py-2 font-black text-gray-900 text-lg min-w-[40px] text-center">
                {qty}
              </span>
              <button
                onClick={() => setQty(q => q + 1)}
                className="px-3 py-2.5 text-gray-600 hover:bg-gray-100 font-bold text-lg transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>

            <button
              onClick={handleAdd}
              className={`flex-1 flex items-center justify-center gap-2 py-3 font-black text-white text-sm uppercase tracking-wider rounded-sm transition-colors
                ${added ? "bg-green-600" : "bg-[#E4002B] hover:bg-[#c0001f]"}`}
            >
              <ShoppingCart size={16} />
              {added
                ? "Cart mein add ho gaya!"
                : `Add ${qty > 1 ? `(${qty})` : ""} to Cart — Rs ${item.price * qty}`}
            </button>
          </div>
        </div>

        <div className="h-8" />
      </div>
    </div>
  );
}
