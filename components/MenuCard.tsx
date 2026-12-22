"use client";

import type { MenuItem } from "@/types/menu";

interface MenuCardProps {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
}

export default function MenuCard({ item, onAdd }: MenuCardProps) {
  return (
    <article className="flex min-h-56 flex-col border border-[#d9d1c2] bg-white p-5 shadow-[5px_5px_0_#315c48]">
      <div className="mb-4 flex items-start justify-between gap-3">
        <span className="text-xs font-bold uppercase text-[#315c48]">{item.category}</span>
        {item.isNew && <span className="bg-[#e66a33] px-2 py-1 text-xs font-bold text-white">ใหม่</span>}
      </div>
      <h3 className="text-xl font-bold">{item.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-[#667085]">{item.description}</p>
      <div className="mt-5 flex items-center justify-between">
        <strong className="text-lg">฿{item.price}</strong>
        <button
          type="button"
          disabled={item.soldOut}
          onClick={() => onAdd(item)}
          className="border border-[#315c48] px-4 py-2 text-sm font-bold text-[#315c48] transition hover:bg-[#315c48] hover:text-white disabled:cursor-not-allowed disabled:border-[#b5b2aa] disabled:text-[#9a988f]"
        >
          {item.soldOut ? "หมดแล้ว" : "เพิ่มในตะกร้า"}
        </button>
      </div>
    </article>
  );
}
