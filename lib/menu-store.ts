import { promises as fs } from "node:fs";
import path from "node:path";
import type { MenuItem } from "@/types/menu";

const menuPath = path.join(process.cwd(), "data", "menu.json");

export async function getMenus(): Promise<MenuItem[]> {
  const raw = await fs.readFile(menuPath, "utf8");
  return JSON.parse(raw) as MenuItem[];
}

export async function saveMenus(menus: MenuItem[]) {
  await fs.writeFile(menuPath, JSON.stringify(menus, null, 2), "utf8");
}

export async function getMenuById(id: number): Promise<MenuItem | undefined> {
  const menus = await getMenus();
  return menus.find((menu) => menu.id === id);
}
