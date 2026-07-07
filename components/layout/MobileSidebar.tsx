"use client";

import { Sidebar } from "./Sidebar";

export function MobileSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <button
        type="button"
        className="absolute inset-0 bg-ink/40 transition-opacity duration-200"
        onClick={onClose}
        aria-label="Close navigation"
      />
      <div className="absolute left-0 top-0 h-full w-72 max-w-[86vw] transition-transform duration-200 ease-out">
        <Sidebar onNavigate={onClose} />
      </div>
    </div>
  );
}
