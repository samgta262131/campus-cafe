"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { MenuItem } from "@/types/menu";
import { saveOrder } from "@/lib/order-store";

export type OrderFormState = { errors: Record<string, string>; values: Record<string, string> };

export async function placeOrder(cart: MenuItem[], _state: OrderFormState, formData: FormData): Promise<OrderFormState> {
  const values = Object.fromEntries(Array.from(formData.entries()).map(([key, value]) => [key, String(value)]));
  const errors: Record<string, string> = {};
  const customerName = String(formData.get("customerName") ?? "").trim();
  const studentId = String(formData.get("studentId") ?? "").trim();
  const pickupTime = String(formData.get("pickupTime") ?? "").trim();

  if (!customerName) errors.customerName = "กรุณากรอกชื่อผู้สั่ง";
  if (!/^\d{8,10}$/.test(studentId)) errors.studentId = "รหัสนักศึกษาต้องเป็นตัวเลข 8-10 หลัก";
  if (!pickupTime) errors.pickupTime = "กรุณาเลือกเวลารับสินค้า";
  if (cart.length === 0) errors.cart = "กรุณาเลือสินค้าอย่างน้อย 1 รายการ";
  if (Object.keys(errors).length) return { errors, values };

  const id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  await saveOrder({
    id,
    customerName,
    studentId,
    pickupTime,
    items: cart.map((item) => ({ id: item.id, name: item.name, price: item.price })),
    total: cart.reduce((sum, item) => sum + item.price, 0),
  });
  revalidatePath("/admin/orders");
  redirect(`/order/${id}`);
}
