"use client";

import { useState } from "react";
import type { MenuItem } from "@/types/menu";
import MenuBoard from "@/components/MenuBoard";
import OrderForm from "@/components/OrderForm";

interface ShopProps {
  menus: MenuItem[];
}

export default function Shop({ menus }: ShopProps) {
  const [cart, setCart] = useState<MenuItem[]>([]);

  function addToCart(item: MenuItem) {
    setCart((current) => [...current, item]);
  }

  function clearCart() {
    setCart([]);
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <header className="border-b border-[#d9d1c2] bg-[#315c48] text-white">
        <div className="mx-auto flex max-w-6xl items-end justify-between px-5 py-8">
          <div>
            <p className="text-xs font-bold uppercase">Campus Coffee Lab</p>
            <h1 className="mt-1 text-3xl font-black">เมนูวันนี้</h1>
          </div>
          <a href="/admin/menu" className="border border-white/70 px-3 py-2 text-sm font-bold hover:bg-white hover:text-[#315c48]">
            จัดการเมนู
          </a>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-8 lg:grid-cols-[minmax(0,1fr)_280px]">
        <MenuBoard menus={menus} onAdd={addToCart} />

        <aside className="h-fit border border-[#d9d1c2] bg-white p-5 lg:sticky lg:top-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">ตะกร้า</h2>
            {cart.length > 0 && (
              <button type="button" onClick={clearCart} className="text-sm font-bold text-[#a33c20] underline">
                ล้างตะกร้า
              </button>
            )}
          </div>

          {cart.length === 0 ? (
            <p className="mt-4 text-sm text-[#667085]">ยังไม่มีสินค้าในตะกร้า</p>
          ) : (
            <ul className="mt-4 space-y-2 text-sm">
              {cart.map((item, index) => (
                <li key={`${item.id}-${index}`} className="flex justify-between gap-3 border-b border-[#eee9df] pb-2">
                  <span>{item.name}</span>
                  <strong>฿{item.price}</strong>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-5 flex items-center justify-between border-t border-[#315c48] pt-4">
            <span className="font-bold">รวม</span>
            <strong className="text-xl text-[#e66a33]">฿{total}</strong>
          </div>

          <OrderForm cart={cart} />
        </aside>
      </div>
    </>
  );
}
