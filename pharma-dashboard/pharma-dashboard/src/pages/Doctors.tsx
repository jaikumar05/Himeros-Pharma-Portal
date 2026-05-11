import { useState } from "react";
import { useApp } from "@/lib/data-context";
import { formatINR } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Plus, MessageSquare, Phone, Mail, MapPin, Edit2 } from "lucide-react";
import { AddDoctorModal } from "@/components/modals/AddDoctorModal";

export default function Doctors() {
  const { doctors } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [search, setSearch] = useState("");
  const [spec, setSpec] = useState("all");

  const filteredDoctors = doctors.filter(d => {
    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.city.toLowerCase().includes(search.toLowerCase());
    const matchesSpec = spec === "all" || d.specialization === spec;
    return matchesSearch && matchesSpec;
  });

  const specializations = Array.from(new Set(doctors.map(d => d.specialization)));

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-serif text-[#1A1F1A]">Doctors</h1>
        <Button className="bg-[#2D5A27] text-white" onClick={() => setShowAdd(true)}>
          <Plus className="mr-2 h-4 w-4" /> Add Doctor
        </Button>
      </div>

      <div className="flex flex-wrap gap-4">
        <Input 
          placeholder="Search doctors by name or city..." 
          className="max-w-sm bg-white" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Select value={spec} onValueChange={setSpec}>
          <SelectTrigger className="w-[200px] bg-white">
            <SelectValue placeholder="Specialization" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Specializations</SelectItem>
            {specializations.map(s => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredDoctors.map(doctor => (
          <div key={doctor.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-14 h-14 rounded-full bg-[#2D5A27]/10 text-[#2D5A27] flex items-center justify-center text-xl font-bold shrink-0">
                {doctor.name.replace('Dr. ', '').split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-lg text-[#1A1F1A] truncate">{doctor.name}</h3>
                <Badge variant="secondary" className="bg-[#E8F3E6] text-[#2D5A27] mt-1 font-medium">{doctor.specialization}</Badge>
              </div>
            </div>
            
            <div className="space-y-2 text-sm text-[#6B7B6B] flex-1 mb-4">
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {doctor.city} • {doctor.experience} Exp</div>
              <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> {doctor.mobile}</div>
              <div className="flex items-center gap-2"><Mail className="h-4 w-4" /> <span className="truncate">{doctor.email}</span></div>
            </div>

            <div className="bg-gray-50 rounded-xl p-3 grid grid-cols-3 gap-2 mb-4 text-center text-sm">
              <div>
                <p className="text-[#6B7B6B] text-xs mb-1">Purchases</p>
                <p className="font-bold text-[#1A1F1A]">{formatINR(doctor.totalPurchase)}</p>
              </div>
              <div className="border-x border-gray-200">
                <p className="text-[#6B7B6B] text-xs mb-1">Balance</p>
                <p className={`font-bold ${doctor.balance > 0 ? 'text-[#E05252]' : 'text-[#1A1F1A]'}`}>{formatINR(doctor.balance)}</p>
              </div>
              <div>
                <p className="text-[#6B7B6B] text-xs mb-1">Discount</p>
                <p className="font-bold text-[#4A8C42]">{doctor.discount}%</p>
              </div>
            </div>

            <div className="flex gap-2 mt-auto pt-4 border-t border-gray-100">
              <Button variant="outline" className="flex-1 bg-white hover:bg-gray-50">View Details</Button>
              <Button variant="ghost" size="icon" className="text-[#4A8C42] hover:bg-[#E8F3E6]"><MessageSquare className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="text-[#6B7B6B]"><Edit2 className="h-4 w-4" /></Button>
            </div>
          </div>
        ))}
        {filteredDoctors.length === 0 && (
          <div className="col-span-full py-12 text-center text-[#6B7B6B]">
            No doctors found matching your criteria.
          </div>
        )}
      </div>

      <AddDoctorModal open={showAdd} onOpenChange={setShowAdd} />
    </div>
  );
}
