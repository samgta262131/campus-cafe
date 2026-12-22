"use client";

import { useState } from "react";
import type { Category, MenuItem } from "@/types/menu";
import MenuCard from "@/components/MenuCard";

interface MenuBoardProps {
  menus: MenuItem[];
  onAdd: (item: MenuItem) => void;
}

const filters: { value: "all" | Category; label: string }[] = [
  { value: "all", label: "ทั้งหมด" },
  { value: "coffee", label: "กาแฟ" },
  { value: "tea", label: "ชา" },
  { value: "bakery", label: "เบเกอรี่" },
  { value: "juice", label: "น้ำผลไม้" },
];

export default function MenuBoard({ menus, onAdd }: MenuBoardProps) {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const visibleMenus = filter === "all" ? menus : menus.filter((item) => item.category === filter);

  return (
    <section>
      <div className="mb-6 flex flex-wrap gap-2" aria-label="ตัวกรองหมวดเมนู">
        {filters.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setFilter(option.value)}
            className={`border px-4 py-2 text-sm font-bold ${filter === option.value ? "border-[#315c48] bg-[#315c48] text-white" : "border-[#d9d1c2] bg-white"}`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {visibleMenus.length === 0 ? (
        <p className="border border-dashed border-[#b8b0a1] p-8 text-center text-[#667085]">ไม่มีเมนูในหมวดนี้</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visibleMenus.map((item) => (
            <MenuCard key={item.id} item={item} onAdd={onAdd} />
          ))}
        </div>
      )}
    </section>
  );
}
