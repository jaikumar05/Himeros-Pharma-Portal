import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { FileBarChart, Users, Package, Warehouse, CalendarClock, TrendingUp } from "lucide-react";
import { ReportModal } from "@/components/modals/ReportModal";

const reportsList = [
  { id: 1, title: "Doctor-wise Purchase", desc: "Detailed breakdown of purchases by doctors, outstanding balances and discounts.", icon: Users, color: "text-[#2D5A27]", bg: "bg-[#D4EDDA]" },
  { id: 2, title: "MR Performance", desc: "Targets vs achieved, incentives calculated, and area-wise performance metrics.", icon: TrendingUp, color: "text-[#4A8C42]", bg: "bg-[#E8F3E6]" },
  { id: 3, title: "Product Sales", desc: "Fast moving products, sales volume, and revenue generated per product category.", icon: Package, color: "text-[#C49A2A]", bg: "bg-[#C49A2A]/10" },
  { id: 4, title: "Stockist Sales", desc: "Distribution metrics, stockist returns, and payment tracking.", icon: Warehouse, color: "text-[#6B7B6B]", bg: "bg-gray-100" },
  { id: 5, title: "Expiry & Stock Alert", desc: "Products nearing expiry date and items running low on stock.", icon: CalendarClock, color: "text-[#E05252]", bg: "bg-[#F5D5D5]" },
  { id: 6, title: "Monthly Financial Summary", desc: "Aggregated sales, returns, and net revenue for the current month.", icon: FileBarChart, color: "text-[#1A1F1A]", bg: "bg-[#DDD5F0]" },
];

export default function Reports() {
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-serif text-[#1A1F1A]">Reports</h1>
          <p className="text-[#6B7B6B] mt-1">Generate and download system reports</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        {reportsList.map((report) => (
          <Card 
            key={report.id} 
            className="cursor-pointer hover:shadow-md transition-all border border-gray-100 hover:border-[#4A8C42]/30 group"
            onClick={() => setSelectedReport(report.title)}
          >
            <CardContent className="p-6">
              <div className={`w-12 h-12 rounded-xl ${report.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <report.icon className={`h-6 w-6 ${report.color}`} />
              </div>
              <h3 className="font-bold text-lg text-[#1A1F1A] mb-2">{report.title}</h3>
              <p className="text-sm text-[#6B7B6B] leading-relaxed">{report.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <ReportModal 
        open={!!selectedReport} 
        onOpenChange={(o) => !o && setSelectedReport(null)} 
        title={selectedReport || ""} 
      />
    </div>
  );
}
