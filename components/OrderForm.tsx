"use client";

import { useActionState } from "react";
import type { MenuItem } from "@/types/menu";
import { placeOrder, type OrderFormState } from "@/app/order/actions";

interface OrderFormProps {
  cart: MenuItem[];
}

const initialState: OrderFormState = { errors: {}, values: {} };

export default function OrderForm({ cart }: OrderFormProps) {
  const action = placeOrder.bind(null, cart);
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction} className="mt-5 grid gap-3 border-t border-[#d9d1c2] pt-5">
      <label className="grid gap-1 text-sm font-bold">ชื่อผู้สั่ง
        <input name="customerName" defaultValue={state.values.customerName} className="border border-[#c9c1b3] px-3 py-2 font-normal" />
        {state.errors.customerName && <span className="font-normal text-[#b33b24]">{state.errors.customerName}</span>}
      </label>
      <label className="grid gap-1 text-sm font-bold">รหัสนักศึกษา
        <input name="studentId" inputMode="numeric" defaultValue={state.values.studentId} className="border border-[#c9c1b3] px-3 py-2 font-normal" />
        {state.errors.studentId && <span className="font-normal text-[#b33b24]">{state.errors.studentId}</span>}
      </label>
      <label className="grid gap-1 text-sm font-bold">เวลารับสินค้า
        <select name="pickupTime" defaultValue={state.values.pickupTime} className="border border-[#c9c1b3] px-3 py-2 font-normal">
          <option value="">เลือกเวลา</option>
          <option value="09:00">09:00</option>
          <option value="12:00">12:00</option>
          <option value="15:00">15:00</option>
        </select>
        {state.errors.pickupTime && <span className="font-normal text-[#b33b24]">{state.errors.pickupTime}</span>}
      </label>
      {state.errors.cart && <p className="text-sm text-[#b33b24]">{state.errors.cart}</p>}
      {cart.length > 0 && <button type="submit" className="mt-2 bg-[#e66a33] px-4 py-3 font-bold text-white">ยืนยันสั่งซื้อ</button>}
    </form>
  );
}
