"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { MobileSidebar } from "./MobileSidebar";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="min-h-screen text-ink">
      <div className="fixed inset-y-0 left-0 hidden w-72 lg:block">
        <Sidebar />
      </div>
      <MobileSidebar open={open} onClose={() => setOpen(false)} />
      <div className="lg:pl-72">
        <Topbar pathname={pathname} onMenu={() => setOpen(true)} />
        <main className="page-gutters pb-10 pt-6 lg:pb-14 lg:pt-4">
          <div className="content-shell">{children}</div>
        </main>
      </div>
    </div>
  );
}
