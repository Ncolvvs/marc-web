"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { dashboardNavItems } from "@/lib/constants/routes";
import { cn } from "@/lib/utils/cn";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden h-screen w-72 shrink-0 border-r border-[#1E1F23] bg-[#0B0B0C] p-5 lg:block">
      <div className="mb-10">
        <div className="text-2xl font-semibold tracking-tight">Marc</div>
        <p className="mt-1 text-sm text-[#A1A1AA]">
          AI Remodeling Copilot
        </p>
      </div>

      <nav className="space-y-2">
        {dashboardNavItems.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "block rounded-2xl px-4 py-3 text-sm text-[#A1A1AA] transition hover:bg-[#111214] hover:text-white",
                isActive && "bg-[#111214] text-white"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}