import Link from "next/link";
import { getMenus } from "@/lib/menu-store";
import { deleteMenu } from "@/app/admin/menu/actions";

export const instant = false;

interface PageProps {
  searchParams: Promise<{ q?: string; category?: string }>;
}

export default async function AdminMenuPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const menus = await getMenus();
  const query = (params.q ?? "").trim().toLowerCase();
  const filtered = menus.filter((menu) => {
    const matchesQuery = !query || menu.name.toLowerCase().includes(query);
    const matchesCategory = !params.category || params.category === "all" || menu.category === params.category;
    return matchesQuery && matchesCategory;
  });

  return (
    <div className="mx-auto max-w-5xl px-5 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-black">รายการเมนู</h2>
        <Link href="/admin/menu/new" className="bg-[#e66a33] px-4 py-2 font-bold text-white">เพิ่มเมนู</Link>
      </div>

      <form className="mb-6 grid gap-3 border border-[#d9d1c2] bg-white p-4 sm:grid-cols-[1fr_180px_auto]" method="get">
        <input name="q" defaultValue={params.q} placeholder="ค้นชื่อเมนู" className="border border-[#c9c1b3] px-3 py-2" />
        <select name="category" defaultValue={params.category ?? "all"} className="border border-[#c9c1b3] px-3 py-2">
          <option value="all">ทุกหมวด</option>
          <option value="coffee">กาแฟ</option>
          <option value="tea">ชา</option>
          <option value="bakery">เบเกอรี่</option>
          <option value="juice">น้ำผลไม้</option>
        </select>
        <button type="submit" className="bg-[#315c48] px-5 py-2 font-bold text-white">ค้นหา</button>
      </form>

      <div className="overflow-x-auto border border-[#d9d1c2] bg-white">
        <table className="w-full text-left">
          <thead className="border-b border-[#d9d1c2] bg-[#efeadd]">
            <tr><th className="p-3">เมนู</th><th className="p-3">หมวด</th><th className="p-3">ราคา</th><th className="p-3">จัดการ</th></tr>
          </thead>
          <tbody>
            {filtered.map((menu) => (
              <tr key={menu.id} className="border-b border-[#eee9df]">
                <td className="p-3 font-bold">{menu.name}{menu.soldOut && <span className="ml-2 text-xs text-[#a33c20]">หมดแล้ว</span>}</td>
                <td className="p-3">{menu.category}</td>
                <td className="p-3">฿{menu.price}</td>
                <td className="p-3">
                  <div className="flex gap-3">
                    <Link href={`/admin/menu/${menu.id}/edit`} className="font-bold text-[#315c48] underline">แก้ไข</Link>
                    <form action={deleteMenu.bind(null, menu.id)}><button type="submit" className="font-bold text-[#a33c20] underline">ลบ</button></form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
