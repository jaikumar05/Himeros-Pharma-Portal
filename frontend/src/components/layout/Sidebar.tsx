import { useLocation, Link } from "wouter";
import {
  Home, Package, Grid3x3, Stethoscope, UserCog, Warehouse, Briefcase,
  ClipboardList, BarChart3, CreditCard, FileBarChart, Settings, LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useApp } from "@/lib/data-context";
import { useAuth } from "@/lib/auth-context";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const menuGroups = [
  {
    label: "Main Menu",
    items: [
      { name: "Dashboard", icon: Home, href: "/" },
      { name: "Products", icon: Package, href: "/products", badge: "products" },
      { name: "Categories", icon: Grid3x3, href: "/categories" },
    ],
  },
  {
    label: "CRM",
    items: [
      { name: "Doctors", icon: Stethoscope, href: "/doctors" },

      { name: "Stockists", icon: Warehouse, href: "/stockists" },
      { name: "Employees", icon: Briefcase, href: "/employees" },
    ],
  },
  {
    label: "Operations",
    items: [
      { name: "Orders", icon: ClipboardList, href: "/orders", badge: "pendingOrders" },
      { name: "Sales", icon: BarChart3, href: "/sales" },
      { name: "Payments", icon: CreditCard, href: "/payments" },
      { name: "Reports", icon: FileBarChart, href: "/reports" },
    ],
  },
  {
    label: "System",
    items: [
      { name: "Settings", icon: Settings, href: "/settings" },
    ],
  },
];

export function Sidebar() {
  const [location] = useLocation();
  const { products, orders } = useApp();
  const { user, logout } = useAuth();

  const pendingOrdersCount = orders.filter((o) => o.status === "Pending").length;

  const getBadgeValue = (type?: string) => {
    if (type === "products") return products.length;
    if (type === "pendingOrders") return pendingOrdersCount > 0 ? pendingOrdersCount : null;
    return null;
  };

  const filteredMenuGroups = menuGroups.map(group => {
    if (user?.role === "Doctor") {
      if (group.label === "CRM") return null;
      
      const filteredItems = group.items.filter(item => 
        ["Dashboard", "Products", "Orders", "Payments", "Settings"].includes(item.name)
      );
      
      if (filteredItems.length === 0) return null;
      return { ...group, items: filteredItems };
    }
    return group;
  }).filter(Boolean) as typeof menuGroups;

  return (
    <aside className="fixed inset-y-0 left-0 z-50 flex w-[64px] md:w-[240px] flex-col bg-[#141A14] text-white transition-all duration-300">
      <div className="flex pt-4 pb-2 items-center justify-center md:justify-start md:px-6 shrink-0">
        <div className="flex items-center gap-2">
          <img src="/Himeros%20pharma.png" alt="Himeros Pharma" className="h-[60px] px-2 md:px-0 md:h-[80px] w-auto object-contain drop-shadow-md" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <nav className="flex flex-col gap-6 px-2 md:px-3">
          {filteredMenuGroups.map((group) => (
            <div key={group.label} className="flex flex-col gap-1">
              <span className="hidden md:block px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6B7B6B]">
                {group.label}
              </span>
              {group.items.map((item) => {
                const isActive =
                  location === item.href ||
                  (item.href !== "/" && location.startsWith(item.href));
                const badgeVal = getBadgeValue(item.badge);

                const navItem = (
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-[10px] px-2 md:px-3 py-2.5 transition-colors group relative",
                      isActive
                        ? "bg-[#4A8C42] text-white font-medium"
                        : "text-[#9BAA9B] hover:bg-white/5 hover:text-white",
                      "justify-center md:justify-start"
                    )}
                  >
                    <item.icon
                      className={cn(
                        "h-5 w-5 shrink-0",
                        isActive ? "text-white" : "text-[#9BAA9B] group-hover:text-white"
                      )}
                    />
                    <span className="hidden md:block flex-1 truncate text-sm">{item.name}</span>
                    {badgeVal !== null && (
                      <span
                        className={cn(
                          "hidden md:flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-medium",
                          isActive ? "bg-white text-[#4A8C42]" : "bg-[#2D5A27] text-white"
                        )}
                      >
                        {badgeVal}
                      </span>
                    )}
                  </Link>
                );

                return (
                  <div key={item.href} className="relative">
                    {/* Mobile (icon-only with tooltip) */}
                    <div className="md:hidden">
                      <Tooltip delayDuration={0}>
                        <TooltipTrigger asChild>{navItem}</TooltipTrigger>
                        <TooltipContent side="right" className="flex items-center gap-2">
                          {item.name}
                          {badgeVal !== null && (
                            <span className="rounded-full bg-[#4A8C42] px-1.5 text-[10px] text-white">
                              {badgeVal}
                            </span>
                          )}
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    {/* Desktop */}
                    <div className="hidden md:block">{navItem}</div>
                  </div>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-white/10 p-2 md:p-3 shrink-0">
        <div className="flex items-center justify-center md:justify-start gap-3 rounded-[10px] px-2 py-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2D5A27] font-semibold text-white">
            {user?.name?.charAt(0) || "U"}
          </div>
          <div className="hidden md:flex flex-col overflow-hidden flex-1">
            <span className="truncate text-sm font-medium text-white">{user?.name || "User"}</span>
            <span className="truncate text-xs text-[#9BAA9B]">{user?.role || "Guest"}</span>
          </div>
          <button
            onClick={logout}
            className="hidden md:flex items-center justify-center w-8 h-8 rounded-lg text-[#9BAA9B] hover:text-white hover:bg-white/10 transition-colors"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}

