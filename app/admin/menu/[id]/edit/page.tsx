import { notFound } from "next/navigation";
import MenuForm from "@/components/admin/MenuForm";
import { updateMenu } from "@/app/admin/menu/actions";
import { getMenuById } from "@/lib/menu-store";

export const instant = false;

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditMenuPage({ params }: PageProps) {
  const { id } = await params;
  const menu = await getMenuById(Number(id));
  if (!menu) notFound();

  const action = updateMenu.bind(null, menu.id);

  return (
    <div className="mx-auto max-w-3xl px-5 py-8">
      <h2 className="mb-5 text-xl font-black">แก้ไขเมนู</h2>
      <MenuForm action={action} menu={menu} />
    </div>
  );
}
