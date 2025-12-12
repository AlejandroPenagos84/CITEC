import { AppSidebar } from "@/components/ui/AppSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import type { ReactNode } from "react";
import "@/styles/global.css";

export default function LayoutMobile({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex flex-col min-h-screen w-full">
        {/* Navbar con fondo azul oscuro */}
        <header
          className="
            sticky top-0 z-50
            flex items-center justify-between
            px-4 py-3
            bg-[#0F172A] backdrop-blur-md
            shadow-sm
          "
        >
          <div className="text-base md:text-xl font-bold text-slate-100">
            Logo Grupo Investigación
          </div>

          {/* Trigger con colores para fondo oscuro */}
          <SidebarTrigger className="p-2 rounded text-slate-200 hover:bg-white/10" />
        </header>

        {/* Contenido */}
        <main className="flex-1 p-4 bg-slate-900">
          {children}
        </main>

        <AppSidebar />
      </div>
    </SidebarProvider>
  );
}
