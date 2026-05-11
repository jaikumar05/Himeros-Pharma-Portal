import { useState } from "react";
import { formatINR } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, History, Edit2, Phone, Mail, Building } from "lucide-react";
import { AddEmployeeModal } from "@/components/modals/AddEmployeeModal";

type Employee = {
  id: string;
  name: string;
  role: string;
  department: string;
  mobile: string;
  email: string;
  joining: string;
  salary: number;
  incentive: number;
  status: string;
};

const initialEmployees: Employee[] = [
  { id: "EMP-1", name: "Kiran Patel", role: "HR Manager", department: "Operations", mobile: "9800011111", email: "kiran.p@pharmacore.com", joining: "10 Jan 2019", salary: 65000, incentive: 0, status: "Active" },
  { id: "EMP-2", name: "Priya Sharma", role: "Accountant", department: "Finance", mobile: "9800011112", email: "priya.s@pharmacore.com", joining: "15 Mar 2020", salary: 55000, incentive: 0, status: "Active" },
  { id: "EMP-3", name: "Devansh Singh", role: "Zonal Manager", department: "Sales", mobile: "9800011113", email: "devansh.s@pharmacore.com", joining: "01 Jul 2018", salary: 120000, incentive: 45000, status: "Active" },
  { id: "EMP-4", name: "Ananya Desai", role: "Marketing Head", department: "Marketing", mobile: "9800011114", email: "ananya.d@pharmacore.com", joining: "20 Nov 2021", salary: 90000, incentive: 15000, status: "Active" },
  { id: "EMP-5", name: "Rohan Gupta", role: "Area Sales Manager", department: "Sales", mobile: "9800011115", email: "rohan.g@pharmacore.com", joining: "05 Feb 2022", salary: 75000, incentive: 25000, status: "Active" },
  { id: "EMP-6", name: "Neha Verma", role: "HR Executive", department: "Operations", mobile: "9800011116", email: "neha.v@pharmacore.com", joining: "12 Sep 2023", salary: 45000, incentive: 0, status: "Active" },
];

export default function Employees() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [showAdd, setShowAdd] = useState(false);

  const handleAdd = (data: any) => {
    setEmployees([{ ...data, id: `EMP-${employees.length + 1}` }, ...employees]);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-serif text-[#1A1F1A]">Employees</h1>
        <Button className="bg-[#2D5A27] text-white" onClick={() => setShowAdd(true)}>
          <Plus className="mr-2 h-4 w-4" /> Add Employee
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {employees.map(emp => (
          <div key={emp.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#141A14] text-white flex items-center justify-center text-lg font-bold shrink-0">
                  {emp.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </div>
                <div>
                  <h3 className="font-bold text-[#1A1F1A]">{emp.name}</h3>
                  <p className="text-sm text-[#6B7B6B]">{emp.role}</p>
                </div>
              </div>
              <Badge className="bg-[#D4EDDA] text-[#2D5A27] hover:bg-[#D4EDDA]">{emp.status}</Badge>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-sm text-[#6B7B6B]">
                <Building className="w-4 h-4 text-[#9BAA9B]" />
                <Badge variant="secondary" className="bg-gray-100 font-normal">{emp.department}</Badge>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#6B7B6B]">
                <Phone className="w-4 h-4 text-[#9BAA9B]" /> {emp.mobile}
              </div>
              <div className="flex items-center gap-2 text-sm text-[#6B7B6B]">
                <Mail className="w-4 h-4 text-[#9BAA9B]" /> {emp.email}
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-3 flex justify-between items-center mb-4 mt-auto">
              <div>
                <p className="text-[#6B7B6B] text-xs mb-1">Salary / month</p>
                <p className="font-bold text-[#1A1F1A]">{formatINR(emp.salary)}</p>
              </div>
              {emp.incentive > 0 && (
                <div className="text-right">
                  <p className="text-[#6B7B6B] text-xs mb-1">Incentive</p>
                  <p className="font-bold text-[#4A8C42]">{formatINR(emp.incentive)}</p>
                </div>
              )}
            </div>

            <div className="flex gap-2 pt-4 border-t border-gray-100">
              <Button variant="outline" className="flex-1 bg-white hover:bg-gray-50 text-[#1A1F1A]">
                <History className="w-4 h-4 mr-2 text-[#6B7B6B]" /> History
              </Button>
              <Button variant="ghost" size="icon" className="text-[#6B7B6B] hover:bg-gray-100">
                <Edit2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <AddEmployeeModal open={showAdd} onOpenChange={setShowAdd} onAdd={handleAdd} />
    </div>
  );
}
