import { Bell, Info, Search, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";

export function TopNavbar() {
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
          <button type="button" className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500">
            <span className="sr-only">View notifications</span>
            <div className="relative">
              <Bell className="h-6 w-6" aria-hidden="true" />
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
            </div>
          </button>
          
          <button type="button" className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500">
            <span className="sr-only">Info</span>
            <Info className="h-6 w-6" aria-hidden="true" />
          </button>

          {/* Separator */}
          <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" aria-hidden="true" />

          {/* Profile dropdown */}
          <div className="flex items-center gap-x-4 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
            <div className="h-8 w-8 rounded-full bg-[#2D5A27] text-white flex items-center justify-center font-semibold text-sm">
              M
            </div>
            <span className="hidden lg:flex lg:items-center">
              <span className="flex flex-col items-start text-sm font-semibold leading-6 text-gray-900" aria-hidden="true">
                Dr. Mehta
                <span className="text-xs font-normal text-gray-500">MD</span>
              </span>
              <ChevronDown className="ml-2 h-5 w-5 text-gray-400" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
