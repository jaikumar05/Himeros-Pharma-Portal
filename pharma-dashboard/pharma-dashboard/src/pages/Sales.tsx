import { useState } from "react";
import { formatINR } from "@/lib/format";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const chartData = [
  { date: "01 Oct", Sales: 45000, Returns: 2000 },
  { date: "05 Oct", Sales: 52000, Returns: 1500 },
  { date: "10 Oct", Sales: 48000, Returns: 3000 },
  { date: "15 Oct", Sales: 61000, Returns: 1000 },
  { date: "20 Oct", Sales: 55000, Returns: 4000 },
  { date: "25 Oct", Sales: 72000, Returns: 2500 },
  { date: "30 Oct", Sales: 68000, Returns: 1800 },
];

const productSales = [
  { product: "Cefixime 200mg", units: 4500, revenue: 427500, returns: 15000, net: 412500, mrpDiff: "₹25" },
  { product: "Azithromycin 500mg", units: 3200, revenue: 272000, returns: 8500, net: 263500, mrpDiff: "₹25" },
  { product: "Pantoprazole 40mg", units: 5800, revenue: 406000, returns: 22000, net: 384000, mrpDiff: "₹20" },
  { product: "Metformin 500mg", units: 8500, revenue: 382500, returns: 5000, net: 377500, mrpDiff: "₹15" },
  { product: "Paracetamol 500mg", units: 12000, revenue: 240000, returns: 2000, net: 238000, mrpDiff: "₹10" },
];

export default function Sales() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-serif text-[#1A1F1A]">Sales Dashboard</h1>
        <div className="flex items-center gap-3">
          <Select defaultValue="30d">
            <SelectTrigger className="w-[180px] bg-white">
              <SelectValue placeholder="Date Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
              <SelectItem value="90d">Last 90 Days</SelectItem>
              <SelectItem value="1y">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="bg-white"><Download className="h-4 w-4 mr-2" /> Export</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-[#D4EDDA] border-0 shadow-sm">
          <CardContent className="p-6">
            <p className="text-[#2D5A27] font-medium mb-1">Total Sales</p>
            <h2 className="text-4xl font-bold text-[#1A1F1A]">{formatINR(4250000)}</h2>
            <p className="text-sm text-[#2D5A27] mt-2">+12.5% from previous period</p>
          </CardContent>
        </Card>
        <Card className="bg-[#F5D5D5] border-0 shadow-sm">
          <CardContent className="p-6">
            <p className="text-[#E05252] font-medium mb-1">Total Returns</p>
            <h2 className="text-4xl font-bold text-[#1A1F1A]">{formatINR(125000)}</h2>
            <p className="text-sm text-[#E05252] mt-2">-2.1% from previous period</p>
          </CardContent>
        </Card>
        <Card className="bg-[#C8E6E0] border-0 shadow-sm">
          <CardContent className="p-6">
            <p className="text-[#1A1F1A]/70 font-medium mb-1">Net Revenue</p>
            <h2 className="text-4xl font-bold text-[#1A1F1A]">{formatINR(4125000)}</h2>
            <p className="text-sm text-[#2D5A27] mt-2">+14.2% from previous period</p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <div className="p-6 pb-2">
          <h3 className="text-lg font-bold text-[#1A1F1A]">30-Day Sales Trend</h3>
        </div>
        <CardContent>
          <div className="h-[350px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#6B7B6B' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7B6B' }} tickFormatter={(val) => `₹${val/1000}K`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(val: number) => formatINR(val)}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                <Line type="monotone" dataKey="Sales" stroke="#2D5A27" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Returns" stroke="#E05252" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-[#1A1F1A]">Product-wise Sales</h3>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-gray-50">
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead className="text-right">Units Sold</TableHead>
                <TableHead className="text-right">Revenue</TableHead>
                <TableHead className="text-right">Returns</TableHead>
                <TableHead className="text-right">Net Revenue</TableHead>
                <TableHead className="text-right">MRP - Sale Diff</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {productSales.map((row, i) => (
                <TableRow key={i} className="hover:bg-gray-50/50">
                  <TableCell className="font-semibold text-[#1A1F1A]">{row.product}</TableCell>
                  <TableCell className="text-right font-medium">{row.units.toLocaleString()}</TableCell>
                  <TableCell className="text-right font-medium text-[#2D5A27]">{formatINR(row.revenue)}</TableCell>
                  <TableCell className="text-right text-[#E05252]">{formatINR(row.returns)}</TableCell>
                  <TableCell className="text-right font-bold text-[#1A1F1A]">{formatINR(row.net)}</TableCell>
                  <TableCell className="text-right text-[#C49A2A]">{row.mrpDiff}/unit</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
