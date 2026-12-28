"use client";

import { Suspense, useState, type ReactNode } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Sidebar } from "@/components/layout/sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleToggleSidebar = () => {
    if (window.matchMedia("(max-width: 767px)").matches) {
      setMobileOpen((prev) => !prev);
    } else {
      setSidebarOpen((prev) => !prev);
    }
  };

  return (
    <div className="min-h-dvh bg-background">
      {/* Navbar */}
      <Navbar onToggleSidebar={handleToggleSidebar} />

      {/* Mobile Navigation */}
      <Suspense fallback={null}>
        <MobileNav isOpen={mobileOpen} onOpenChange={setMobileOpen} />
      </Suspense>

      {/* Main Layout */}
      <div className="flex min-h-[calc(100dvh-4rem)]">
        {/* Desktop Sidebar */}
        <Suspense fallback={null}>
          <Sidebar isOpen={sidebarOpen} />
        </Suspense>

        {/* Page Content */}
        <main id="main-content" className="min-w-0 flex-1 p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
