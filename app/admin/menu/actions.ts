"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { Category, MenuItem } from "@/types/menu";
import { getMenus, saveMenus } from "@/lib/menu-store";

export type MenuFormState = { errors: Record<string, string>; values: Record<string, string> };

export async function createMenu(_state: MenuFormState, formData: FormData): Promise<MenuFormState> {
  const values = Object.fromEntries(Array.from(formData.entries()).map(([key, value]) => [key, String(value)]));
  const errors: Record<string, string> = {};
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const price = Number(formData.get("price"));
  const category = String(formData.get("category") ?? "") as Category;

  if (!name) errors.name = "กรุณากรอกชื่อเมนู";
  if (!description) errors.description = "กรุณากรอกคำอธิบาย";
  if (!Number.isFinite(price) || price <= 0) errors.price = "ราคาต้องมากกว่า 0";
  if (!["coffee", "tea", "bakery", "juice"].includes(category)) errors.category = "กรุณาเลือกหมวดหมู่";
  if (Object.keys(errors).length) return { errors, values };

  const menus = await getMenus();
  const nextId = menus.reduce((max, menu) => Math.max(max, menu.id), 0) + 1;
  await saveMenus([...menus, { id: nextId, name, description, price, category, isNew: formData.get("isNew") === "on", soldOut: formData.get("soldOut") === "on" }]);
  revalidatePath("/");
  revalidatePath("/admin/menu");
  redirect("/admin/menu");
}

export async function updateMenu(id: number, _state: MenuFormState, formData: FormData): Promise<MenuFormState> {
  const values = Object.fromEntries(Array.from(formData.entries()).map(([key, value]) => [key, String(value)]));
  const errors: Record<string, string> = {};
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const price = Number(formData.get("price"));
  const category = String(formData.get("category") ?? "") as Category;

  if (!name) errors.name = "กรุณากรอกชื่อเมนู";
  if (!description) errors.description = "กรุณากรอกคำอธิบาย";
  if (!Number.isFinite(price) || price <= 0) errors.price = "ราคาต้องมากกว่า 0";
  if (!["coffee", "tea", "bakery", "juice"].includes(category)) errors.category = "กรุณาเลือกหมวดหมู่";
  if (Object.keys(errors).length) return { errors, values };

  const menus = await getMenus();
  const updated = menus.map((menu) => menu.id === id ? { ...menu, name, description, price, category, isNew: formData.get("isNew") === "on", soldOut: formData.get("soldOut") === "on" } as MenuItem : menu);
  await saveMenus(updated);
  revalidatePath("/");
  revalidatePath("/admin/menu");
  redirect("/admin/menu");
}

export async function deleteMenu(id: number) {
  const menus = await getMenus();
  await saveMenus(menus.filter((menu) => menu.id !== id));
  revalidatePath("/");
  revalidatePath("/admin/menu");
  redirect("/admin/menu");
}
