import { useState } from "react";
import { formatINR } from "@/lib/format";
import { useApp } from "@/lib/data-context";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const receivedPayments = [
  { id: "PAY-101", date: "24 Oct 2023", from: "Apollo Medicos", amount: 150000, mode: "Bank Transfer", status: "Success" },
  { id: "PAY-102", date: "23 Oct 2023", from: "Dr. Rajesh Patel", amount: 45000, mode: "UPI", status: "Success" },
  { id: "PAY-103", date: "22 Oct 2023", from: "Metro Medicals", amount: 250000, mode: "Cheque", status: "Success" },
];

const pendingPayments = [
  { id: "INV-201", dueDate: "30 Oct 2023", from: "Raj Pharma Agency", amount: 450000, daysOverdue: 0 },
  { id: "INV-202", dueDate: "15 Oct 2023", from: "Dr. Vikram Singh", amount: 55000, daysOverdue: 10 },
  { id: "INV-203", dueDate: "20 Oct 2023", from: "Apollo Medicos", amount: 100000, daysOverdue: 5 },
];

export default function Payments() {
  const { mrs } = useApp();
  const [tab, setTab] = useState("received");

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-serif text-[#1A1F1A]">Payments & Financials</h1>
      </div>

      <Tabs value={tab} onValueChange={setTab} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-3 mb-6">
          <TabsTrigger value="received">Received</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="payouts">MR Payouts</TabsTrigger>
        </TabsList>

        <TabsContent value="received" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="bg-[#D4EDDA] border-0 shadow-sm">
              <CardContent className="p-6">
                <p className="text-[#2D5A27] font-medium mb-1">Total Received (This Month)</p>
                <h2 className="text-3xl font-bold text-[#1A1F1A]">{formatINR(1850000)}</h2>
              </CardContent>
            </Card>
            <Card className="bg-white border border-gray-100 shadow-sm">
              <CardContent className="p-6">
                <p className="text-[#6B7B6B] font-medium mb-1">Last Payment Received</p>
                <h2 className="text-3xl font-bold text-[#1A1F1A]">{formatINR(150000)}</h2>
                <p className="text-sm text-[#6B7B6B] mt-1">from Apollo Medicos on 24 Oct</p>
              </CardContent>
            </Card>
          </div>

          <Card className="shadow-sm overflow-hidden">
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow>
                  <TableHead>Transaction ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Received From</TableHead>
                  <TableHead>Payment Mode</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {receivedPayments.map((pay) => (
                  <TableRow key={pay.id} className="hover:bg-gray-50/50">
                    <TableCell className="font-medium text-[#4A8C42]">{pay.id}</TableCell>
                    <TableCell className="text-[#6B7B6B]">{pay.date}</TableCell>
                    <TableCell className="font-semibold">{pay.from}</TableCell>
                    <TableCell>{pay.mode}</TableCell>
                    <TableCell className="text-right font-bold text-[#2D5A27]">{formatINR(pay.amount)}</TableCell>
                    <TableCell className="text-center">
                      <Badge className="bg-[#D4EDDA] text-[#2D5A27] hover:bg-[#D4EDDA]">{pay.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="pending" className="space-y-6">
          <Card className="bg-[#F5D5D5] border-0 shadow-sm">
            <CardContent className="p-6">
              <p className="text-[#E05252] font-medium mb-1">Total Outstanding</p>
              <h2 className="text-3xl font-bold text-[#1A1F1A]">{formatINR(605000)}</h2>
            </CardContent>
          </Card>

          <Card className="shadow-sm overflow-hidden">
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow>
                  <TableHead>Invoice ID</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Party Name</TableHead>
                  <TableHead className="text-center">Days Overdue</TableHead>
                  <TableHead className="text-right">Amount Due</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingPayments.map((pay) => (
                  <TableRow key={pay.id} className="hover:bg-gray-50/50">
                    <TableCell className="font-medium text-[#1A1F1A]">{pay.id}</TableCell>
                    <TableCell className="text-[#6B7B6B]">{pay.dueDate}</TableCell>
                    <TableCell className="font-semibold">{pay.from}</TableCell>
                    <TableCell className="text-center">
                      {pay.daysOverdue > 0 ? (
                        <Badge variant="outline" className="text-[#E05252] border-[#E05252] bg-[#F5D5D5]/50">{pay.daysOverdue} days</Badge>
                      ) : (
                        <span className="text-[#6B7B6B] text-sm">Not due yet</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right font-bold text-[#E05252]">{formatINR(pay.amount)}</TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="outline" className="border-[#2D5A27] text-[#2D5A27]">Record Payment</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="payouts" className="space-y-6">
          <Card className="bg-[#DDD5F0] border-0 shadow-sm">
            <CardContent className="p-6">
              <p className="text-[#1A1F1A]/70 font-medium mb-1">Pending Payouts (Incentives + Salary)</p>
              <h2 className="text-3xl font-bold text-[#1A1F1A]">
                {formatINR(mrs.reduce((acc, mr) => acc + mr.incentive + 25000, 0))}
              </h2>
            </CardContent>
          </Card>

          <Card className="shadow-sm overflow-hidden">
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow>
                  <TableHead>MR Name / ID</TableHead>
                  <TableHead className="text-right">Base Salary</TableHead>
                  <TableHead className="text-right">Earned Incentive</TableHead>
                  <TableHead className="text-right">Total Payable</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mrs.map((mr) => {
                  const baseSalary = 25000; // Mock base salary
                  const total = baseSalary + mr.incentive;
                  return (
                    <TableRow key={mr.id} className="hover:bg-gray-50/50">
                      <TableCell>
                        <div className="font-semibold text-[#1A1F1A]">{mr.name}</div>
                        <div className="text-xs text-[#6B7B6B]">{mr.empId}</div>
                      </TableCell>
                      <TableCell className="text-right font-medium text-[#6B7B6B]">{formatINR(baseSalary)}</TableCell>
                      <TableCell className="text-right font-semibold text-[#4A8C42]">{formatINR(mr.incentive)}</TableCell>
                      <TableCell className="text-right font-bold text-[#1A1F1A]">{formatINR(total)}</TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" className="bg-[#2D5A27] text-white">Process Payout</Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
