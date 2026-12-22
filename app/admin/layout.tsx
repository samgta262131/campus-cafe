import type { ReactNode } from "react";
import Link from "next/link";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen">
      <header className="border-b border-[#d9d1c2] bg-[#315c48] text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
          <div>
            <p className="text-xs font-bold uppercase">Campus Cafe</p>
            <h1 className="text-2xl font-black">หลังร้าน</h1>
          </div>
          <Link href="/" className="border border-white/70 px-3 py-2 text-sm font-bold hover:bg-white hover:text-[#315c48]">หน้าร้าน</Link>
        </div>
      </header>
      {children}
    </main>
  );
}
