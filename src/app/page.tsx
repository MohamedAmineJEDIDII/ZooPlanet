"use client";

import { useState } from "react";
import Footer from "@/components/Footer";

const orders = [
  {
    id: "b38d4b",
    date: "8 août 2025",
    status: "En cours",
    statusColor: "bg-amber-100 text-amber-600",
    address: "Ariana Tunis\n12345 Council Bluffs",
    payment: "Paiement à la livraison",
    subtotal: "32.00 TND",
    shipping: "7.00 TND",
    total: "39.00 TND",
  },
  {
    id: "326fc1",
    date: "7 août 2025",
    status: "En attente",
    statusColor: "bg-amber-100 text-amber-600",
    address: "Ariana Tunis\n12345 Council Bluffs",
    payment: "Paiement à la livraison",
    subtotal: "79.99 TND",
    shipping: "7.00 TND",
    total: "86.99 TND",
  },
];

export default function ProfilePage() {
  const [firstName, setFirstName] = useState("admin");
  const [lastName, setLastName] = useState("forTesting");
  const email = "admin2@example.com";

  return (
    <div className="min-h-screen bg-[#f7f4f2]">
      {/* Navbar */}
      <nav className="bg-white border-b border-[#e8ddd8] px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-10">
          {/* Logo */}
          <div className="w-9 h-9 rounded-full border-2 border-[#5c1f2e] flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#5c1f2e]">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#FFC116" strokeWidth="1.5" fill="none"/>
            </svg>
          </div>
          <div className="flex w-full justify-center items-center pl-120 py-2 gap-10 text-sm text-[#F48221]">
            <a href="#" className="hover:text-[#FFC116] transition-colors">Home</a>
            <a href="#" className="hover:text-[#FFC116] transition-colors">Fragrances</a>
            <a href="#" className="hover:text-[#FFC116] transition-colors">Our Story</a>
            <a href="#" className="hover:text-[#FFC116] transition-colors">Contact</a>
          </div>
        </div>
        <div className="flex items-center gap-5 text-[#3a2020]">
          <button className="hover:text-[#c0446a] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          </button>
          <button className="hover:text-[#c0446a] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </button>
          <button className="relative hover:text-[#c0446a] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            <span className="absolute -top-1.5 -right-1.5 bg-[#c0446a] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
          </button>
        </div>
      </nav>

      {/* Main */}
      <main className="max-w-3xl mx-auto px-4 py-10">
        {/* Header card */}
        <div className="bg-[#F48120] rounded-2xl px-8 py-5 flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-full bg-[#FF9D00] flex items-center justify-center">
              <svg className="w-6 h-6 text-white/70" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
            <div>
              <p className="text-white font-semibold text-base leading-tight">admin forTesting</p>
              <p className="text-white/60 text-sm">admin2@example.com</p>
            </div>
          </div>
          <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-sm px-4 py-2 rounded-lg transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Personal Info */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-5">
              <svg className="w-5 h-5 text-[#1a1a1a]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <h2 className="font-semibold text-[#1a1a1a] text-base">Personal Information</h2>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label className="block text-xs text-[#888] mb-1">First Name</label>
                <input
                  value={firstName}
                  onChange={e => setFirstName(e.target.value)}
                  className="w-full border border-[#FF9D00] rounded-lg px-3 py-2 text-sm text-[#1a1a1a] focus:outline-none focus:border-[#c0446a] focus:ring-1 focus:ring-[#c0446a]/20 transition"
                />
              </div>
              <div>
                <label className="block text-xs text-[#888] mb-1">Last Name</label>
                <input
                  value={lastName}
                  onChange={e => setLastName(e.target.value)}
                  className="w-full border border-[#FF9D00] rounded-lg px-3 py-2 text-sm text-[#1a1a1a] focus:outline-none focus:border-[#c0446a] focus:ring-1 focus:ring-[#c0446a]/20 transition"
                />
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-xs text-[#888] mb-1">Email Address</label>
              <div className="relative">
                <input
                  value={email}
                  readOnly
                  className="w-full border border-[#FF9D00] rounded-lg px-3 py-2 text-sm text-[#1a1a1a] bg-[#faf8f7] pr-20"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-green-600 font-medium">Verified</span>
              </div>
              <p className="text-[10px] text-[#aaa] mt-1">Contact support if you need to change your email</p>
            </div>

            <button className="w-full bg-gradient-to-r from-[#FF9D00] to-[#FF9D00] text-white text-sm font-medium py-2.5 rounded-lg hover:opacity-90 transition flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              Update Profile
            </button>
          </div>

          {/* Order History */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-5">
              <svg className="w-5 h-5 text-[#1a1a1a]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              <h2 className="font-semibold text-[#1a1a1a] text-base">Historique des commandes</h2>
            </div>

            <div className="flex flex-col gap-4">
              {orders.map(order => (
                <div key={order.id} className="border border-[#FF9D00] rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-[#FF9D00] font-semibold text-sm">Commande #{order.id}</p>
                      <p className="text-xs text-[#aaa]">Passée le {order.date}</p>
                    </div>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${order.statusColor}`}>{order.status}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
                    <div>
                      <p className="text-[#888] font-medium mb-0.5">Adresse de livraison</p>
                      <p className="text-[#333] whitespace-pre-line">{order.address}</p>
                    </div>
                    <div>
                      <p className="text-[#888] font-medium mb-0.5">Méthode de paiement</p>
                      <p className="text-[#FF9D00]">{order.payment}</p>
                    </div>
                  </div>

                  <div className="border-t border-[#f0eae7] pt-3 text-xs space-y-1">
                    <div className="flex justify-between text-[#888]">
                      <span>Sous-total</span>
                      <span>{order.subtotal}</span>
                    </div>
                    <div className="flex justify-between text-[#888]">
                      <span>Livraison</span>
                      <span>{order.shipping}</span>
                    </div>
                    <div className="flex justify-between font-bold text-[#1a1a1a] text-sm mt-1">
                      <span>Total</span>
                      <span>{order.total}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
