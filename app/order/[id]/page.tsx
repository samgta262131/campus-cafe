import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrderById } from "@/lib/order-store";

export const instant = false;

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function OrderConfirmationPage({ params }: PageProps) {
  const { id } = await params;
  const order = await getOrderById(id);
  if (!order) notFound();

  return (
    <main className="mx-auto min-h-screen max-w-2xl px-5 py-16">
      <section className="border border-[#d9d1c2] bg-white p-6 shadow-[8px_8px_0_#315c48]">
        <p className="text-sm font-bold text-[#315c48]">รับคำสั่งซื้อแล้ว</p>
        <h1 className="mt-2 text-3xl font-black">ขอบคุณคุณ {order.customerName}</h1>
        <p className="mt-3 text-[#667085]">เลขที่คำสั่งซื้อ <strong>{order.id}</strong></p>
        <p className="mt-2 text-[#667085]">เวลารับสินค้า {order.pickupTime}</p>

        <ul className="mt-6 space-y-2 border-y border-[#eee9df] py-4">
          {order.items.map((item) => (
            <li key={item.id} className="flex justify-between"><span>{item.name}</span><strong>฿{item.price}</strong></li>
          ))}
        </ul>
        <p className="mt-5 flex justify-between text-lg font-black"><span>ยอดรวม</span><span>฿{order.total}</span></p>
        <Link href="/" className="mt-7 inline-block bg-[#315c48] px-5 py-3 font-bold text-white">กลับหน้าร้าน</Link>
      </section>
    </main>
  );
}
