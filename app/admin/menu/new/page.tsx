import MenuForm from "@/components/admin/MenuForm";
import { createMenu } from "@/app/admin/menu/actions";

export default function NewMenuPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-8">
      <h2 className="mb-5 text-xl font-black">เพิ่มเมนูใหม่</h2>
      <MenuForm action={createMenu} />
    </div>
  );
}
