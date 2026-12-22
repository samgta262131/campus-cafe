import Shop from "@/components/Shop";
import { getMenus } from "@/lib/menu-store";

export const instant = false;

export default async function Home() {
  const menus = await getMenus();

  return (
    <main className="min-h-screen">
      <Shop menus={menus} />
    </main>
  );
}
