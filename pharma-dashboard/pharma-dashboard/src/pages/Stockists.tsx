import { useState } from "react";
import { formatINR } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Edit2, Eye } from "lucide-react";
import { AddStockistModal } from "@/components/modals/AddStockistModal";

type Stockist = {
  id: string;
  name: string;
  address: string;
  area: string;
  mobile: string;
  gstNo: string;
  target: number;
  sales: number;
  returns: number;
  discount: number;
  balance: number;
  status: string;
};

const initialStockists: Stockist[] = [
  { id: "STK-1", name: "Apollo Medicos", address: "12/A Ring Road", area: "Jaipur Central", mobile: "9876500001", gstNo: "08AABCB1234D1ZZ", target: 1500000, sales: 1250000, returns: 45000, discount: 10, balance: 250000, status: "Active" },
  { id: "STK-2", name: "Sanjeevani Pharma", address: "Shop 4, Main Market", area: "Udaipur East", mobile: "9876500002", gstNo: "08AABCB1234D2Z1", target: 800000, sales: 850000, returns: 12000, discount: 12, balance: 0, status: "Active" },
  { id: "STK-3", name: "Metro Medicals", address: "City Center Plaza", area: "Jodhpur South", mobile: "9876500003", gstNo: "08AABCB1234D3Z2", target: 1200000, sales: 980000, returns: 30000, discount: 10, balance: 120000, status: "Active" },
  { id: "STK-4", name: "LifeCare Distributors", address: "Station Road", area: "Ajmer North", mobile: "9876500004", gstNo: "08AABCB1234D4Z3", target: 500000, sales: 420000, returns: 5000, discount: 8, balance: 45000, status: "Active" },
  { id: "STK-5", name: "Raj Pharma Agency", address: "GIDC Area", area: "Kota West", mobile: "9876500005", gstNo: "08AABCB1234D5Z4", target: 2000000, sales: 1850000, returns: 85000, discount: 15, balance: 450000, status: "Active" },
];

export default function Stockists() {
  const [stockists, setStockists] = useState<Stockist[]>(initialStockists);
  const [showAdd, setShowAdd] = useState(false);

  const handleAdd = (data: any) => {
    setStockists([{ ...data, id: `STK-${stockists.length + 1}` }, ...stockists]);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-serif text-[#1A1F1A]">Stockists</h1>
        <Button className="bg-[#2D5A27] text-white" onClick={() => setShowAdd(true)}>
          <Plus className="mr-2 h-4 w-4" /> Add Stockist
        </Button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-gray-50">
              <TableRow>
                <TableHead>Name / Address</TableHead>
                <TableHead>Contact / GST</TableHead>
                <TableHead className="text-right">Target</TableHead>
                <TableHead className="text-right">Sales</TableHead>
                <TableHead className="text-right">Returns</TableHead>
                <TableHead className="text-right">Balance</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stockists.map((stk) => (
                <TableRow key={stk.id} className="hover:bg-gray-50/50">
                  <TableCell>
                    <div className="font-semibold text-[#1A1F1A]">{stk.name}</div>
                    <div className="text-xs text-[#6B7B6B]">{stk.address}, {stk.area}</div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm font-medium">{stk.mobile}</div>
                    <div className="text-xs text-[#6B7B6B]">GST: {stk.gstNo}</div>
                  </TableCell>
                  <TableCell className="text-right font-medium text-[#6B7B6B]">{formatINR(stk.target)}</TableCell>
                  <TableCell className="text-right font-semibold text-[#2D5A27]">{formatINR(stk.sales)}</TableCell>
                  <TableCell className="text-right text-[#E05252]">{formatINR(stk.returns)}</TableCell>
                  <TableCell className={`text-right font-bold ${stk.balance > 0 ? 'text-[#C49A2A]' : 'text-[#1A1F1A]'}`}>{formatINR(stk.balance)}</TableCell>
                  <TableCell className="text-center">
                    <Badge className="bg-[#D4EDDA] text-[#2D5A27] hover:bg-[#D4EDDA]">{stk.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-[#4A8C42] hover:bg-[#E8F3E6]"><Eye className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-[#6B7B6B]"><Edit2 className="h-4 w-4" /></Button>
                  </TableCell>
                </TableRow>
              ))}
              {stockists.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-12 text-[#6B7B6B]">
                    No stockists found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <AddStockistModal open={showAdd} onOpenChange={setShowAdd} onAdd={handleAdd} />
    </div>
  );
}
