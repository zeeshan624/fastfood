// "use client";
// import { useEffect, useState } from "react";
// import { Loader2, RefreshCw, ShoppingBag, User, Phone, MessageSquare, MapPin, Truck, Store } from "lucide-react";
// import Link from "next/link";

// type OrderItem = { itemId: string; name: string; price: number; quantity: number; imageUrl: string };
// type AddonItem = { itemId: string; name: string; price: number; quantity: number };
// type Order = {
//   _id: string;
//   orderNumber: string;
//   customerName: string;
//   mobile: string;
//   mode: string;
//   pickupLocation: string;
//   deliveryAddress: string;
//   deliveryFee: number;
//   instructions: string;
//   items: OrderItem[];
//   addons: AddonItem[];
//   subtotal: number;
//   addonsTotal: number;
//   posFee: number;
//   gst: number;
//   total: number;
//   status: string;
//   createdAt: string;
// };

// const STATUSES = ["pending", "confirmed", "preparing", "ready", "delivered", "cancelled"];
// const STATUS_COLORS: Record<string, string> = {
//   pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
//   confirmed: "bg-blue-100 text-blue-700 border-blue-200",
//   preparing: "bg-orange-100 text-orange-700 border-orange-200",
//   ready: "bg-green-100 text-green-700 border-green-200",
//   delivered: "bg-gray-100 text-gray-600 border-gray-200",
//   cancelled: "bg-red-100 text-red-600 border-red-200",
// };

// export default function AdminOrders() {
//   const [orders, setOrders] = useState<Order[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [filterStatus, setFilterStatus] = useState("all");
//   const [updating, setUpdating] = useState<string | null>(null);
//   const [lastRefresh, setLastRefresh] = useState(new Date());

//   const load = () => {
//     setLoading(true);
//     fetch("/api/orders")
//       .then(r => r.json())
//       .then(data => {
//         setOrders(Array.isArray(data) ? data : []);
//         setLoading(false);
//         setLastRefresh(new Date());
//       })
//       .catch(() => setLoading(false));
//   };

//   useEffect(() => {
//     load();
//     const iv = setInterval(load, 30000);
//     return () => clearInterval(iv);
//   }, []);

//   const updateStatus = async (id: string, status: string) => {
//     setUpdating(id);
//     try {
//       const res = await fetch(`/api/orders/${id}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ status }),
//       });

//       if (!res.ok) {
//         const errData = await res.json().catch(() => ({}));
//         alert(`Status update fail hua: ${errData.error || res.statusText}`);
//         setUpdating(null);
//         return;
//       }

//       const updatedOrder = await res.json();
//       setOrders(prev =>
//         prev.map(o => (o._id === id ? { ...o, status: updatedOrder.status } : o))
//       );
//     } catch (err) {
//       alert("Network error: status update nahi hua.");
//       console.error(err);
//     } finally {
//       setUpdating(null);
//     }
//   };

//   const pendingCount = orders.filter(o => o.status === "pending").length;
//   const filtered = filterStatus === "all" ? orders : orders.filter(o => o.status === filterStatus);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header */}
//       <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-3 sticky top-0 z-10">
//         <Link href="/admin-panel" className="text-xs text-gray-500 hover:text-[#E4002B]">← Admin</Link>
//         <h1 className="text-lg font-black text-gray-900">Orders</h1>
//         {pendingCount > 0 && (
//           <span className="bg-[#E4002B] text-white text-xs font-black px-2 py-0.5 rounded-full animate-pulse">
//             {pendingCount} pending
//           </span>
//         )}
//         <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-0.5 rounded-full">
//           {orders.length} total
//         </span>
//         <span className="text-[10px] text-gray-400 hidden md:block ml-1">
//           Updated: {lastRefresh.toLocaleTimeString("en-PK")}
//         </span>
//         <button onClick={load} className="ml-auto text-gray-400 hover:text-[#E4002B] transition-colors p-1" title="Refresh">
//           <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
//         </button>
//       </div>

//       <div className="p-4 max-w-4xl mx-auto">
//         {/* Filter Tabs */}
//         <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
//           {["all", ...STATUSES].map(s => (
//             <button key={s} onClick={() => setFilterStatus(s)}
//               className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors
//                 ${filterStatus === s ? "bg-[#E4002B] text-white" : "bg-white text-gray-600 border border-gray-200 hover:border-[#E4002B]"}`}>
//               {s}
//               {s !== "all" && (
//                 <span className="ml-1 opacity-60">
//                   ({orders.filter(o => o.status === s).length})
//                 </span>
//               )}
//             </button>
//           ))}
//         </div>

//         {/* Orders */}
//         {loading && orders.length === 0 ? (
//           <div className="flex justify-center py-20">
//             <Loader2 size={32} className="animate-spin text-[#E4002B]" />
//           </div>
//         ) : filtered.length === 0 ? (
//           <div className="text-center py-16">
//             <ShoppingBag size={48} className="text-gray-200 mx-auto mb-3" />
//             <p className="text-gray-400 font-semibold">Koi order nahi mila</p>
//           </div>
//         ) : (
//           <div className="space-y-3">
//             {filtered.map(order => (
//               <div key={order._id} className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">

//                 {/* Order Header */}
//                 <div className="flex items-start justify-between mb-3">
//                   <div>
//                     <div className="flex items-center gap-2 mb-1 flex-wrap">
//                       <span className="font-black text-gray-900 text-xl">{order.orderNumber}</span>
//                       <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase border ${STATUS_COLORS[order.status]}`}>
//                         {order.status}
//                       </span>
//                       {/* Mode badge */}
//                       <span className={`flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-full uppercase
//                         ${order.mode === "delivery" ? "bg-purple-100 text-purple-700" : "bg-cyan-100 text-cyan-700"}`}>
//                         {order.mode === "delivery" ? <Truck size={10} /> : <Store size={10} />}
//                         {order.mode}
//                       </span>
//                     </div>
//                     {/* Customer Info */}
//                     <div className="flex items-center gap-3 flex-wrap">
//                       <div className="flex items-center gap-1 text-sm text-gray-700">
//                         <User size={13} className="text-gray-400" />
//                         <span className="font-semibold">{order.customerName}</span>
//                       </div>
//                       <div className="flex items-center gap-1 text-sm text-gray-600">
//                         <Phone size={13} className="text-gray-400" />
//                         <span>{order.mobile}</span>
//                       </div>
//                     </div>
//                     {/* Instructions */}
//                     {order.instructions && (
//                       <div className="flex items-start gap-1 mt-1.5 text-xs text-gray-500">
//                         <MessageSquare size={11} className="text-gray-400 mt-0.5 shrink-0" />
//                         <span className="italic">"{order.instructions}"</span>
//                       </div>
//                     )}
//                   </div>
//                   <div className="text-right shrink-0 ml-3">
//                     <p className="font-black text-[#E4002B] text-xl">Rs {order.total}</p>
//                     <p className="text-[10px] text-gray-400 mt-0.5">
//                       {new Date(order.createdAt).toLocaleString("en-PK", {
//                         day: "numeric", month: "short",
//                         hour: "2-digit", minute: "2-digit",
//                       })}
//                     </p>
//                   </div>
//                 </div>

//                 {/* Location Info — Restaurant + Customer Address */}
//                 <div className="bg-gray-50 rounded px-3 py-2.5 mb-3 space-y-1.5">
//                   <div className="flex items-start gap-1.5 text-xs text-gray-700">
//                     <Store size={13} className="text-gray-400 mt-0.5 shrink-0" />
//                     <span>
//                       <strong>{order.mode === "delivery" ? "Deliver From" : "Pickup From"}:</strong>{" "}
//                       {order.pickupLocation || "N/A"}
//                     </span>
//                   </div>
//                   {order.mode === "delivery" && (
//                     <div className="flex items-start gap-1.5 text-xs text-gray-700">
//                       <MapPin size={13} className="text-gray-400 mt-0.5 shrink-0" />
//                       <span>
//                         <strong>Customer Address:</strong>{" "}
//                         {order.deliveryAddress || <span className="text-red-500 italic">Not provided</span>}
//                       </span>
//                     </div>
//                   )}
//                 </div>

//                 {/* Order Items */}
//                 <div className="space-y-2 border-t border-gray-50 pt-3 mb-3">
//                   <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">Items</p>
//                   {order.items.map((item, i) => (
//                     <div key={i} className="flex items-center gap-3">
//                       <div className="w-10 h-10 rounded bg-gray-100 overflow-hidden shrink-0">
//                         {item.imageUrl
//                           ? <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
//                           : <div className="w-full h-full bg-gray-200" />
//                         }
//                       </div>
//                       <span className="text-sm text-gray-700 flex-1">{item.name}</span>
//                       <span className="text-xs text-gray-400 font-semibold">x{item.quantity}</span>
//                       <span className="text-sm font-bold text-gray-900 w-20 text-right">
//                         Rs {item.price * item.quantity}
//                       </span>
//                     </div>
//                   ))}
//                 </div>

//                 {/* Add-ons — shown separately if present */}
//                 {order.addons && order.addons.length > 0 && (
//                   <div className="space-y-2 border-t border-gray-50 pt-3 mb-3 bg-amber-50/50 -mx-4 px-4">
//                     <p className="text-[10px] font-black uppercase tracking-wider text-amber-700 pt-1">+ Add-ons</p>
//                     {order.addons.map((addon, i) => (
//                       <div key={i} className="flex items-center gap-3">
//                         <span className="text-sm text-gray-700 flex-1">{addon.name}</span>
//                         <span className="text-xs text-gray-400 font-semibold">x{addon.quantity}</span>
//                         <span className="text-sm font-bold text-gray-900 w-20 text-right">
//                           Rs {addon.price * addon.quantity}
//                         </span>
//                       </div>
//                     ))}
//                   </div>
//                 )}

//                 {/* Price Breakdown */}
//                 <div className="bg-gray-50 rounded px-3 py-2 mb-3 text-xs text-gray-500 space-y-0.5">
//                   <div className="flex justify-between">
//                     <span>Subtotal</span><span>Rs {order.subtotal}</span>
//                   </div>
//                   {order.addonsTotal > 0 && (
//                     <div className="flex justify-between">
//                       <span>Add-ons</span><span>Rs {order.addonsTotal}</span>
//                     </div>
//                   )}
//                   {order.mode === "delivery" && order.deliveryFee > 0 && (
//                     <div className="flex justify-between">
//                       <span>Delivery Fee</span><span>Rs {order.deliveryFee}</span>
//                     </div>
//                   )}
//                   <div className="flex justify-between">
//                     <span>POS Fee</span><span>Rs {order.posFee}</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span>GST (15%)</span><span>Rs {order.gst}</span>
//                   </div>
//                   <div className="flex justify-between font-black text-gray-900 border-t border-gray-200 pt-1 mt-1">
//                     <span>Total</span><span className="text-[#E4002B]">Rs {order.total}</span>
//                   </div>
//                 </div>

//                 {/* Status Update */}
//                 <div className="border-t border-gray-50 pt-3">
//                   <p className="text-[10px] text-gray-400 font-semibold uppercase mb-2">Status Update:</p>
//                   <div className="flex gap-1.5 flex-wrap">
//                     {STATUSES.map(s => (
//                       <button key={s} onClick={() => updateStatus(order._id, s)}
//                         disabled={order.status === s || updating === order._id}
//                         className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full border transition-colors disabled:cursor-not-allowed
//                           ${order.status === s
//                             ? STATUS_COLORS[s] + " ring-2 ring-offset-1 ring-current"
//                             : "bg-gray-50 text-gray-500 border-gray-200 hover:border-[#E4002B] hover:text-[#E4002B]"
//                           }`}>
//                         {updating === order._id && order.status !== s ? "..." : s}
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }



"use client";
import { useEffect, useState } from "react";
import { Loader2, RefreshCw, ShoppingBag, User, Phone, MessageSquare, MapPin, Truck, Store } from "lucide-react";
import Link from "next/link";

type OrderItem = { itemId: string; name: string; price: number; quantity: number; imageUrl: string };
type AddonItem = { itemId: string; name: string; price: number; quantity: number };
type Order = {
  _id: string;
  orderNumber: string;
  customerName: string;
  mobile: string;
  mode: string;
  pickupLocation: string;
  deliveryAddress: string;
  deliveryFee: number;
  instructions: string;
  items: OrderItem[];
  addons: AddonItem[];
  subtotal: number;
  addonsTotal: number;
  posFee: number;
  gst: number;
  total: number;
  status: string;
  createdAt: string;
};

const STATUSES = ["pending", "confirmed", "preparing", "ready", "delivered", "cancelled"];
const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
  confirmed: "bg-blue-100 text-blue-700 border-blue-200",
  preparing: "bg-orange-100 text-orange-700 border-orange-200",
  ready: "bg-green-100 text-green-700 border-green-200",
  delivered: "bg-gray-100 text-gray-600 border-gray-200",
  cancelled: "bg-red-100 text-red-600 border-red-200",
};

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");
  const [updating, setUpdating] = useState<string | null>(null);
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [mounted, setMounted] = useState(false);

  const load = () => {
    setLoading(true);
    fetch("/api/orders")
      .then(r => r.json())
      .then(data => {
        setOrders(Array.isArray(data) ? data : []);
        setLoading(false);
        setLastRefresh(new Date());
      })
      .catch(() => setLoading(false));
  };

 useEffect(() => {
  setMounted(true);

  load();

  const iv = setInterval(load, 30000);

  return () => clearInterval(iv);
}, []);

  const updateStatus = async (id: string, status: string) => {
    setUpdating(id);
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        alert(`Status update fail hua: ${errData.error || res.statusText}`);
        setUpdating(null);
        return;
      }

      const updatedOrder = await res.json();
      setOrders(prev =>
        prev.map(o => (o._id === id ? { ...o, status: updatedOrder.status } : o))
      );
    } catch (err) {
      alert("Network error: status update nahi hua.");
      console.error(err);
    } finally {
      setUpdating(null);
    }
  };

  const pendingCount = orders.filter(o => o.status === "pending").length;
  const filtered = filterStatus === "all" ? orders : orders.filter(o => o.status === filterStatus);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-3 sticky top-0 z-10">
        <Link href="/admin-panel" className="text-xs text-gray-500 hover:text-[#E4002B]">← Admin</Link>
        <h1 className="text-lg font-black text-gray-900">Orders</h1>
        {pendingCount > 0 && (
          <span className="bg-[#E4002B] text-white text-xs font-black px-2 py-0.5 rounded-full animate-pulse">
            {pendingCount} pending
          </span>
        )}
        <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-0.5 rounded-full">
          {orders.length} total
        </span>
        <span className="text-[10px] text-gray-400 hidden md:block ml-1">
  Updated: {mounted ? lastRefresh.toLocaleTimeString("en-PK") : "--:--:--"}
</span>
        <button onClick={load} className="ml-auto text-gray-400 hover:text-[#E4002B] transition-colors p-1" title="Refresh">
          <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
        </button>
      </div>

      <div className="p-4 max-w-4xl mx-auto">
        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
          {["all", ...STATUSES].map(s => (
            <button key={s} onClick={() => setFilterStatus(s)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors
                ${filterStatus === s ? "bg-[#E4002B] text-white" : "bg-white text-gray-600 border border-gray-200 hover:border-[#E4002B]"}`}>
              {s}
              {s !== "all" && (
                <span className="ml-1 opacity-60">
                  ({orders.filter(o => o.status === s).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Orders */}
        {loading && orders.length === 0 ? (
          <div className="flex justify-center py-20">
            <Loader2 size={32} className="animate-spin text-[#E4002B]" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingBag size={48} className="text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 font-semibold">Koi order nahi mila</p>
          </div>
        ) : (
          <div className="space-y-3">
           {filtered.map(order => (
  <div
    key={order._id}
    className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden"
  >

    <div className="p-4">

      {/* Order Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-2">
            <span className="font-black text-gray-900 text-xl">
              {order.orderNumber}
            </span>

            <span
              className={`text-[10px] font-black px-2 py-1 rounded-full uppercase border ${STATUS_COLORS[order.status]}`}
            >
              {order.status}
            </span>

            <span
              className={`flex items-center gap-1 text-[10px] font-black px-2 py-1 rounded-full uppercase ${
                order.mode === "delivery"
                  ? "bg-purple-100 text-purple-700"
                  : "bg-cyan-100 text-cyan-700"
              }`}
            >
              {order.mode === "delivery" ? (
                <Truck size={10}/>
              ) : (
                <Store size={10}/>
              )}
              {order.mode}
            </span>
          </div>


          <div className="flex gap-3 flex-wrap text-sm">
            <span className="flex items-center gap-1 text-gray-700">
              <User size={13}/>
              {order.customerName}
            </span>

            <span className="flex items-center gap-1 text-gray-600">
              <Phone size={13}/>
              {order.mobile}
            </span>
          </div>

        </div>


        <div className="text-right">
          <p className="font-black text-[#E4002B] text-xl">
            Rs {order.total}
          </p>

          <p className="text-xs text-gray-400">
            {new Date(order.createdAt).toLocaleString("en-PK")}
          </p>
        </div>

      </div>


      {/* Address */}
      <div className="bg-gray-50 rounded-lg border p-3 mb-4 space-y-2">

        <div className="flex gap-2 text-sm">
          <Store size={14}/>
          <span>
            <b>Pickup:</b> {order.pickupLocation}
          </span>
        </div>


        {order.mode==="delivery" && (
          <div className="flex gap-2 text-sm">
            <MapPin size={14}/>
            <span>
              <b>Address:</b> {order.deliveryAddress}
            </span>
          </div>
        )}

      </div>



      {/* CART ITEMS */}
      <div className="border-t pt-3 space-y-2">

        <p className="text-xs font-black text-gray-400 uppercase">
          Cart Items
        </p>


        {order.items.map((item,i)=>(

          <div
            key={i}
            className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg p-2"
          >

            {/* Fixed Image */}
            <div className="w-[60px] h-[60px] min-w-[60px] rounded-lg overflow-hidden bg-gray-100">
              
              {item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              ):(
                <div className="w-full h-full bg-gray-200"/>
              )}

            </div>


            <div className="flex-1 min-w-0">
              <p className="font-bold text-gray-800 truncate">
                {item.name}
              </p>

              <p className="text-xs text-gray-400">
                Qty: {item.quantity}
              </p>
            </div>


            <p className="font-black text-gray-900">
              Rs {item.price * item.quantity}
            </p>


          </div>

        ))}


      </div>



      {/* TOTAL */}
      <div className="mt-4 bg-gray-50 rounded-lg p-3 text-sm space-y-1">

        <div className="flex justify-between">
          <span>Subtotal</span>
          <b>Rs {order.subtotal}</b>
        </div>


        <div className="flex justify-between">
          <span>GST</span>
          <b>Rs {order.gst}</b>
        </div>


        <div className="flex justify-between border-t pt-2 text-lg">
          <b>Total</b>
          <b className="text-[#E4002B]">
            Rs {order.total}
          </b>
        </div>

      </div>



      {/* STATUS */}
      <div className="mt-4 border-t pt-3 flex flex-wrap gap-2">

        {STATUSES.map(s=>(

          <button
            key={s}
            onClick={()=>updateStatus(order._id,s)}
            disabled={order.status===s || updating===order._id}
            className={`px-3 py-1 rounded-full text-xs font-black border ${
              order.status===s
              ? STATUS_COLORS[s]
              : "bg-gray-50 text-gray-600"
            }`}
          >
            {updating===order._id ? "..." : s}
          </button>

        ))}

      </div>


    </div>

  </div>
))}
          </div>
        )}
      </div>
    </div>
  );
}
