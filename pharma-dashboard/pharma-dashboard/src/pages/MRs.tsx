import { useState } from "react";
import { useApp } from "@/lib/data-context";
import { formatINR } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Eye, Edit2, Wallet } from "lucide-react";
import { AddMRModal } from "@/components/modals/AddMRModal";
import { Progress } from "@/components/ui/progress";

export default function MRs() {
  const { mrs } = useApp();
  const [showAdd, setShowAdd] = useState(false);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-serif text-[#1A1F1A]">MR / Field Reps</h1>
        <Button className="bg-[#2D5A27] text-white" onClick={() => setShowAdd(true)}>
          <Plus className="mr-2 h-4 w-4" /> Add MR
        </Button>
      </div>

      <div className="space-y-4">
        {mrs.map(mr => {
          const percent = Math.min(100, Math.round((mr.achieved / mr.target) * 100));
          const progressColor = percent >= 80 ? "bg-[#2D5A27]" : percent >= 50 ? "bg-[#C49A2A]" : "bg-[#E05252]";
          
          return (
            <div key={mr.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-start lg:items-center gap-6">
              
              <div className="flex items-center gap-4 w-full lg:w-[250px] shrink-0">
                <div className="w-12 h-12 rounded-full bg-[#4A8C42]/10 text-[#4A8C42] flex items-center justify-center text-lg font-bold shrink-0">
                  {mr.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </div>
                <div>
                  <h3 className="font-bold text-[#1A1F1A] flex items-center gap-2">
                    {mr.name}
                    <Badge variant="outline" className="text-[10px] h-5">{mr.empId}</Badge>
                  </h3>
                  <p className="text-sm text-[#6B7B6B] mt-0.5">{mr.zone}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full lg:flex-1 text-sm">
                <div>
                  <p className="text-[#6B7B6B] text-xs mb-1">Contact Info</p>
                  <p className="font-medium text-[#1A1F1A] truncate">{mr.mobile}</p>
                  <p className="text-[#6B7B6B] truncate">{mr.email}</p>
                </div>
                <div>
                  <p className="text-[#6B7B6B] text-xs mb-1">Joining Date</p>
                  <p className="font-medium text-[#1A1F1A]">{mr.joiningDate}</p>
                  <Badge className="bg-[#D4EDDA] text-[#2D5A27] mt-1 hover:bg-[#D4EDDA]">{mr.status}</Badge>
                </div>
                <div className="col-span-2 sm:col-span-2">
                  <div className="flex justify-between items-end mb-2">
                    <p className="text-[#6B7B6B] text-xs">Target vs Achieved</p>
                    <p className="font-bold text-[#1A1F1A]">{formatINR(mr.achieved)} <span className="text-xs font-normal text-[#6B7B6B]">/ {formatINR(mr.target)}</span></p>
                  </div>
                  <Progress value={percent} className="h-2 bg-gray-100 [&>div]:bg-current" style={{ color: percent >= 80 ? "#2D5A27" : percent >= 50 ? "#C49A2A" : "#E05252" } as any} />
                </div>
              </div>

              <div className="flex items-center gap-6 w-full lg:w-auto shrink-0 justify-between lg:justify-end border-t lg:border-t-0 border-gray-100 pt-4 lg:pt-0">
                <div className="flex gap-4">
                  <div className="text-right">
                    <p className="text-[#6B7B6B] text-xs mb-1">Incentive</p>
                    <p className="font-bold text-[#4A8C42]">{formatINR(mr.incentive)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[#6B7B6B] text-xs mb-1">Balance</p>
                    <p className="font-bold text-[#1A1F1A]">{formatINR(mr.balance)}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" className="h-9 w-9 text-[#6B7B6B] hover:bg-gray-100"><Eye className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" className="h-9 w-9 text-[#6B7B6B] hover:bg-gray-100"><Edit2 className="h-4 w-4" /></Button>
                  <Button variant="outline" size="sm" className="h-9 gap-1 text-[#2D5A27] border-[#2D5A27]/20 hover:bg-[#E8F3E6]"><Wallet className="h-4 w-4" /> Payout</Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <AddMRModal open={showAdd} onOpenChange={setShowAdd} />
    </div>
  );
}
