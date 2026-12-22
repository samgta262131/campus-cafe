"use client";

import { useActionState } from "react";
import type { MenuItem } from "@/types/menu";
import type { MenuFormState } from "@/app/admin/menu/actions";

interface MenuFormProps {
  action: (state: MenuFormState, formData: FormData) => Promise<MenuFormState>;
  menu?: MenuItem;
}

const initialState: MenuFormState = { errors: {}, values: {} };

export default function MenuForm({ action, menu }: MenuFormProps) {
  const [state, formAction] = useActionState(action, initialState);
  const value = (key: string, fallback = "") => state.values[key] ?? fallback;

  return (
    <form action={formAction} className="grid gap-5 border border-[#d9d1c2] bg-white p-6">
      <label className="grid gap-2 text-sm font-bold">ชื่อเมนู
        <input name="name" defaultValue={value("name", menu?.name)} className="border border-[#c9c1b3] px-3 py-3 font-normal" />
        {state.errors.name && <span className="font-normal text-[#b33b24]">{state.errors.name}</span>}
      </label>

      <label className="grid gap-2 text-sm font-bold">คำอธิบาย
        <textarea name="description" defaultValue={value("description", menu?.description)} rows={3} className="border border-[#c9c1b3] px-3 py-3 font-normal" />
        {state.errors.description && <span className="font-normal text-[#b33b24]">{state.errors.description}</span>}
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold">ราคา
          <input name="price" type="number" min="1" defaultValue={value("price", menu ? String(menu.price) : "")} className="border border-[#c9c1b3] px-3 py-3 font-normal" />
          {state.errors.price && <span className="font-normal text-[#b33b24]">{state.errors.price}</span>}
        </label>
        <label className="grid gap-2 text-sm font-bold">หมวดหมู่
          <select name="category" defaultValue={value("category", menu?.category)} className="border border-[#c9c1b3] px-3 py-3 font-normal">
            <option value="">เลือกหมวดหมู่</option>
            <option value="coffee">กาแฟ</option>
            <option value="tea">ชา</option>
            <option value="bakery">เบเกอรี่</option>
            <option value="juice">น้ำผลไม้</option>
          </select>
          {state.errors.category && <span className="font-normal text-[#b33b24]">{state.errors.category}</span>}
        </label>
      </div>

      <div className="flex gap-6 text-sm font-bold">
        <label><input name="isNew" type="checkbox" defaultChecked={menu?.isNew} /> เมนูใหม่</label>
        <label><input name="soldOut" type="checkbox" defaultChecked={menu?.soldOut} /> หมดชั่วคราว</label>
      </div>

      <button type="submit" className="bg-[#315c48] px-5 py-3 font-bold text-white">บันทึกเมนู</button>
    </form>
  );
}
