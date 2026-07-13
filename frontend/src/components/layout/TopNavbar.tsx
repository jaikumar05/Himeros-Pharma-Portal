import { Bell, Info, Search, ChevronDown, User, Settings, LogOut, Package, CheckCircle2, XCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/auth-context";
import { useApp } from "@/lib/data-context";
import { useLocation } from "wouter";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function TopNavbar() {
  const { user, logout } = useAuth();
  const { orders } = useApp();
  const [, setLocation] = useLocation();

  const notifications = user?.role === "MD"
    ? orders.filter(o => o.status === "Pending").slice(0, 5)
    : orders.filter(o => o.orderedBy === user?.name && o.status !== "Pending").slice(0, 5);

  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
        <form className="relative flex flex-1" action="#" method="GET" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="search-field" className="sr-only">
            Search
          </label>
          <Search
            className="pointer-events-none absolute inset-y-0 left-0 h-full w-5 text-gray-400 ml-2"
            aria-hidden="true"
          />
          <Input
            id="search-field"
            className="block h-full w-full border-0 bg-transparent py-0 pl-10 pr-0 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none"
            placeholder="Search products, doctors, orders..."
            type="search"
            name="search"
          />
        </form>
        <div className="flex items-center gap-x-4 lg:gap-x-6">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button" className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500 relative outline-none">
                <span className="sr-only">View notifications</span>
                <Bell className="h-6 w-6" aria-hidden="true" />
                {notifications.length > 0 && (
                  <span className="absolute top-2 right-2 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" />
                )}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {notifications.length === 0 ? (
                <div className="p-4 text-center text-sm text-gray-500">No new notifications</div>
              ) : (
                notifications.map(notif => (
                  <DropdownMenuItem key={notif.id} className="cursor-pointer flex items-start gap-3 p-3" onClick={() => setLocation('/orders')}>
                    {notif.status === "Pending" ? <Package className="h-5 w-5 text-[#C49A2A] mt-0.5" /> :
                     notif.status === "Rejected" ? <XCircle className="h-5 w-5 text-[#E05252] mt-0.5" /> :
                     <CheckCircle2 className="h-5 w-5 text-[#2D5A27] mt-0.5" />}
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-medium text-gray-900">
                        {user?.role === "MD" ? `New Order from ${notif.orderedBy}` : `Order ${notif.status}`}
                      </span>
                      <span className="text-xs text-gray-500">
                        {notif.medicine ? notif.medicine : `${notif.products} items`} • {new Date(notif.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </DropdownMenuItem>
                ))
              )}
            </DropdownMenuContent>
          </DropdownMenu>
          
          <button type="button" className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500">
            <span className="sr-only">Info</span>
            <Info className="h-6 w-6" aria-hidden="true" />
          </button>

          {/* Separator */}
          <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" aria-hidden="true" />

          {/* Profile dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex items-center gap-x-4 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors outline-none">
                <div className="h-8 w-8 rounded-full bg-[#2D5A27] text-white flex items-center justify-center font-semibold text-sm uppercase">
                  {user?.name?.charAt(0) || "U"}
                </div>
                <span className="hidden lg:flex lg:items-center">
                  <span className="flex flex-col items-start text-sm font-semibold leading-6 text-gray-900" aria-hidden="true">
                    {user?.name || "User"}
                    <span className="text-xs font-normal text-gray-500">{user?.role || "Role"}</span>
                  </span>
                  <ChevronDown className="ml-2 h-5 w-5 text-gray-400" aria-hidden="true" />
                </span>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer">
                <User className="mr-2 h-4 w-4" />
                <span>Edit Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer text-red-600 focus:text-red-600" onClick={() => logout()}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Logout</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
