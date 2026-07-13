import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { formatINR, formatDate } from "@/lib/format";
import { useApp } from "@/lib/data-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Plus, UserPlus, FileText, PackagePlus, Check, X, Edit2, Trash2, Download } from "lucide-react";
import { AddProductModal } from "@/components/modals/AddProductModal";
import { NewOrderModal } from "@/components/modals/NewOrderModal";
import { AddDoctorModal } from "@/components/modals/AddDoctorModal";
import { Link } from "wouter";

const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? "" : "http://localhost:5000");

function DoctorDashboard({ user, orders, products, fetchOrders }: { user: any, orders: any[], products: any[], fetchOrders: () => void }) {
  const [showNewOrder, setShowNewOrder] = useState(false);
  const myOrders = orders.filter((o) => o.orderedBy === user.name);
  const myPending = myOrders.filter((o) => o.status === "Pending");
  const totalSpent = myOrders.reduce((s, o) => s + o.total, 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-serif text-[#1A1F1A]">Good morning, Dr. {user?.name.replace('Dr. ', '')} 👋</h1>
          <p className="text-[#6B7B6B]">{formatDate(new Date())}</p>
        </div>
        <div className="flex gap-3">
          <Button className="bg-[#2D5A27] text-white" onClick={() => setShowNewOrder(true)}>
            <Plus className="mr-2 h-4 w-4" /> New Order
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-[#D4EDDA] border-0 shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm font-medium text-[#1A1F1A]/70">Total Orders</p>
            <h3 className="text-3xl font-bold text-[#1A1F1A]">{myOrders.length}</h3>
          </CardContent>
        </Card>
        <Card className="bg-[#C8E6E0] border-0 shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm font-medium text-[#1A1F1A]/70">Pending Deliveries</p>
            <h3 className="text-3xl font-bold text-[#1A1F1A]">{myPending.length}</h3>
          </CardContent>
        </Card>
        <Card className="bg-[#DDD5F0] border-0 shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm font-medium text-[#1A1F1A]/70">Total Spent</p>
            <h3 className="text-3xl font-bold text-[#1A1F1A]">{formatINR(totalSpent)}</h3>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm border-[#4A8C42]/20 border-2 overflow-hidden">
        <CardHeader className="bg-[#F7F8F6] border-b border-[#E2E6DF] py-4">
          <CardTitle className="text-lg font-bold flex items-center gap-2 text-[#2D5A27]">
            <div className="w-8 h-8 rounded-full bg-[#4A8C42]/20 flex items-center justify-center">
              ✨
            </div>
            Personal AI MR Agent
          </CardTitle>
          <p className="text-sm text-[#6B7B6B] font-normal mt-1 ml-10">
            Need medicines? Describe what you need and our AI will place the order automatically.
          </p>
        </CardHeader>
        <CardContent className="pt-6 bg-white">
          <form onSubmit={async (e) => {
            e.preventDefault();
            const form = e.target as HTMLFormElement;
            const reqText = (form.elements.namedItem('request') as HTMLTextAreaElement).value;
            if (!reqText) return;
            
            const btn = form.querySelector('button');
            if (btn) btn.disabled = true;
            
            try {
              const res = await fetch(`${API_URL}/api/ai/request-meds`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  userId: user.id,
                  doctorName: user.name,
                  requestText: reqText
                })
              });
              if (res.ok) {
                alert('Order requested successfully via AI Agent!');
                form.reset();
                fetchOrders(); // Trigger immediate refresh
              } else {
                const err = await res.json();
                alert('Failed: ' + err.error);
              }
            } catch (err) {
              alert('Error processing request.');
            } finally {
              if (btn) btn.disabled = false;
            }
          }}>
            <textarea
              name="request"
              className="w-full h-32 p-4 border border-[#D8DDD5] rounded-xl mb-4 resize-none focus:outline-none focus:ring-2 focus:ring-[#4A8C42]/20 text-[#1A1F1A] placeholder:text-[#9BAA9B] bg-[#F7F8F6] shadow-inner"
              placeholder="e.g. Please send me 10 boxes of Azithromycin 500mg and 5 strips of Cefixime to my clinic..."
            />
            <div className="flex justify-end">
              <Button type="submit" className="bg-[#2D5A27] text-white transition-all hover:bg-[#4A8C42] shadow-md px-6">
                Send Request
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-bold">My Recent Orders</CardTitle>
        </CardHeader>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-gray-50">
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Medicine</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {myOrders.slice(0, 10).map((order) => (
                <TableRow key={order.id} className="hover:bg-gray-50/50">
                  <TableCell className="font-medium text-xs">{order.id.split('-')[0]}</TableCell>
                  <TableCell className="text-sm text-[#6B7B6B] max-w-[200px] truncate">{order.medicine || "Mixed Items"}</TableCell>
                  <TableCell className="font-semibold text-[#1A1F1A]">{formatINR(order.total)}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={
                      order.status === "Completed" ? "bg-[#D4EDDA] text-[#2D5A27] border-transparent" : 
                      order.status === "Pending" ? "bg-[#FFF3CD] text-[#856404] border-transparent" :
                      "bg-[#C8E6E0] text-[#2D5A27] border-transparent"
                    }>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-[#6B7B6B]">{new Date(order.date).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
              {myOrders.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-[#6B7B6B]">
                    No orders placed yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      <NewOrderModal open={showNewOrder} onOpenChange={setShowNewOrder} />
    </div>
  );
}

export default function Dashboard() {
  const { products, orders, doctors, mrs, updateOrderStatus, fetchOrders } = useApp();
  const { user } = useAuth();
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showNewOrder, setShowNewOrder] = useState(false);
  const [showAddDoctor, setShowAddDoctor] = useState(false);
  const [breakdownPeriod, setBreakdownPeriod] = useState("month");
  const [salesPeriod, setSalesPeriod] = useState("week");

  if (user?.role === "Doctor") {
    return <DoctorDashboard user={user} orders={orders} products={products} fetchOrders={fetchOrders} />;
  }

  // --- LIVE DATA CALCULATIONS ---
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todayOrders = orders.filter(o => new Date(o.date) >= today);
  const todaysSalesValue = todayOrders.reduce((sum, o) => sum + o.total, 0);
  
  const activeProductsCount = products.filter(p => p.status === "Active").length;
  
  const expiredNearExpiryCount = products.filter(p => {
    if (!p.expiry) return false;
    const expDate = new Date(p.expiry);
    if (isNaN(expDate.getTime())) return false;
    const diffTime = expDate.getTime() - new Date().getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 90; // expiring within 3 months
  }).length;

  const systemUsersCount = doctors.length + mrs.length + 1; // +1 for MD

  const stats = [
    { label: "Today's Sales", value: formatINR(todaysSalesValue), change: `${todayOrders.length} orders today`, color: "bg-[#D4EDDA]", data: [10, 25, 15, 30, 20] },
    { label: "Active Products", value: activeProductsCount, change: `${products.length} total`, color: "bg-[#C8E6E0]", data: [5, 10, 15, 20, 25] },
    { label: "Expired/Near Expiry", value: expiredNearExpiryCount, change: "Needs attention", color: "bg-[#F5D5D5]", data: [2, 1, 3, 2, 4] },
    { label: "System Users", value: systemUsersCount, change: `${doctors.length} doctors`, color: "bg-[#DDD5F0]", data: [10, 20, 15, 30, 25] },
  ];

  // Sales Breakdown (by Status)
  const breakdownOrders = orders.filter(o => {
    const d = new Date(o.date);
    const now = new Date();
    const diffDays = (now.getTime() - d.getTime()) / (1000 * 3600 * 24);
    if (breakdownPeriod === "month") return diffDays <= 30;
    if (breakdownPeriod === "quarter") return diffDays <= 90;
    return true;
  });

  const pendingTotal = breakdownOrders.filter(o => o.status === "Pending").reduce((s, o) => s + o.total, 0);
  const approvedTotal = breakdownOrders.filter(o => o.status === "Approved").reduce((s, o) => s + o.total, 0);
  const completedTotal = breakdownOrders.filter(o => o.status === "Completed").reduce((s, o) => s + o.total, 0);
  const rejectedTotal = breakdownOrders.filter(o => o.status === "Rejected").reduce((s, o) => s + o.total, 0);
  
  const totalSalesAllTime = breakdownOrders.reduce((s, o) => s + o.total, 0);

  const pieData = [
    { name: "Completed", value: completedTotal, color: "#2D5A27" },
    { name: "Approved", value: approvedTotal, color: "#4A8C42" },
    { name: "Pending", value: pendingTotal, color: "#C49A2A" },
    { name: "Rejected", value: rejectedTotal, color: "#E05252" },
  ].filter(d => d.value > 0);

  if (pieData.length === 0) {
    pieData.push({ name: "No Sales", value: 1, color: "#cbd5e1" });
  }

  // Bar Data
  const now = new Date();
  let barData: any[] = [];
  
  if (salesPeriod === "week") {
    barData = Array.from({length: 7}).map((_, i) => {
      const d = new Date(now);
      d.setDate(d.getDate() - (6 - i));
      const dayStr = d.toLocaleDateString('en-US', { weekday: 'short' });
      const dayOrders = orders.filter(o => {
        const od = new Date(o.date);
        return od.getDate() === d.getDate() && od.getMonth() === d.getMonth() && od.getFullYear() === d.getFullYear();
      });
      const sales = dayOrders.reduce((s, o) => s + o.total, 0);
      return { name: dayStr, Sales: sales, Returns: 0 };
    });
  } else if (salesPeriod === "month") {
    barData = Array.from({length: 4}).map((_, i) => {
      const dEnd = new Date(now);
      dEnd.setDate(dEnd.getDate() - ((3 - i) * 7));
      const dStart = new Date(dEnd);
      dStart.setDate(dStart.getDate() - 7);
      const weekOrders = orders.filter(o => {
        const od = new Date(o.date);
        return od > dStart && od <= dEnd;
      });
      const sales = weekOrders.reduce((s, o) => s + o.total, 0);
      return { name: `Week ${i+1}`, Sales: sales, Returns: 0 };
    });
  } else if (salesPeriod === "year") {
    barData = Array.from({length: 12}).map((_, i) => {
      const d = new Date(now);
      d.setMonth(d.getMonth() - (11 - i));
      const monthStr = d.toLocaleDateString('en-US', { month: 'short' });
      const monthOrders = orders.filter(o => {
        const od = new Date(o.date);
        return od.getMonth() === d.getMonth() && od.getFullYear() === d.getFullYear();
      });
      const sales = monthOrders.reduce((s, o) => s + o.total, 0);
      return { name: monthStr, Sales: sales, Returns: 0 };
    });
  }

  const pendingOrders = orders.filter(o => o.status === "Pending").slice(0, 3);
  const recentSales = orders.filter(o => o.status === "Completed" || o.status === "Approved").slice(0, 5);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-serif text-[#1A1F1A]">Good morning, {user?.name || "User"} 👋</h1>
          <p className="text-[#6B7B6B]">{formatDate(new Date())}</p>
        </div>
        <div className="flex items-center gap-3">
          <Select defaultValue="today">
            <SelectTrigger className="w-[150px] bg-white">
              <SelectValue placeholder="Date Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
            </SelectContent>
          </Select>
          {user?.role !== "MD" && (
            <Button className="bg-[#2D5A27] text-white" onClick={() => setShowNewOrder(true)}>
              <Plus className="mr-2 h-4 w-4" /> New Order
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <Card key={i} className={`${stat.color} border-0 shadow-sm`}>
            <CardContent className="p-5">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-[#1A1F1A]/70">{stat.label}</p>
                  <h3 className="text-3xl font-bold text-[#1A1F1A]">{stat.value}</h3>
                  <p className="text-xs text-[#1A1F1A]/60 bg-white/40 inline-block px-2 py-0.5 rounded-full">{stat.change}</p>
                </div>
                <div className="h-12 w-24 opacity-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={stat.data.map(v => ({ value: v }))}>
                      <Line type="monotone" dataKey="value" stroke="#1A1F1A" strokeWidth={2.5} dot={false} isAnimationActive={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Button variant="outline" className="bg-white hover:bg-gray-50 text-[#1A1F1A]" onClick={() => setShowAddDoctor(true)}>
          <UserPlus className="mr-2 h-4 w-4 text-[#2D5A27]" /> Add Doctor
        </Button>
        {user?.role !== "MD" && (
          <Button variant="outline" className="bg-white hover:bg-gray-50 text-[#1A1F1A]" onClick={() => setShowNewOrder(true)}>
            <FileText className="mr-2 h-4 w-4 text-[#2D5A27]" /> New Order
          </Button>
        )}
        <Button variant="outline" className="bg-white hover:bg-gray-50 text-[#1A1F1A]" onClick={() => setShowAddProduct(true)}>
          <PackagePlus className="mr-2 h-4 w-4 text-[#2D5A27]" /> Add Product
        </Button>
        <Link href="/reports">
          <Button variant="outline" className="bg-white hover:bg-gray-50 text-[#1A1F1A]">
            <Download className="mr-2 h-4 w-4 text-[#2D5A27]" /> View Reports
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-bold">Sales Breakdown</CardTitle>
            <Tabs defaultValue="month" value={breakdownPeriod} onValueChange={setBreakdownPeriod} className="w-[140px]">
              <TabsList className="grid w-full grid-cols-2 h-8">
                <TabsTrigger value="month" className="text-xs">Month</TabsTrigger>
                <TabsTrigger value="quarter" className="text-xs">Quarter</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent>
            <div className="h-[260px] w-full mt-2 relative" style={{ minWidth: 0 }}>
              <div style={{ width: '100%', height: '100%' }}>
                <ResponsiveContainer width="99%" height="100%" debounce={50}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                      stroke="none"
                      isAnimationActive={false}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(val) => `${val}%`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xs text-[#6B7B6B]">Total Sales</span>
                <span className="text-xl font-bold text-[#1A1F1A]">{formatINR(totalSalesAllTime)}</span>
              </div>
            </div>
            <div className="flex gap-4 mt-2">
              {pieData.map(d => (
                <div key={d.name} className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-xs text-[#6B7B6B]">{d.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-bold">Weekly Sales vs Returns</CardTitle>
            <Tabs defaultValue="week" value={salesPeriod} onValueChange={setSalesPeriod} className="w-[200px]">
              <TabsList className="grid w-full grid-cols-3 h-8">
                <TabsTrigger value="week" className="text-xs">Week</TabsTrigger>
                <TabsTrigger value="month" className="text-xs">Month</TabsTrigger>
                <TabsTrigger value="year" className="text-xs">Year</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent>
            <div className="h-[280px] w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9BAA9B' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9BAA9B' }} tickFormatter={(val) => `₹${val/1000}K`} />
                  <Tooltip cursor={{ fill: '#f5f5f5' }} formatter={(val) => `₹${val}`} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                  <Bar dataKey="Sales" fill="#2D5A27" radius={[4, 4, 0, 0]} maxBarSize={40} />
                  <Bar dataKey="Returns" fill="#E05252" radius={[4, 4, 0, 0]} maxBarSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Sales Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-sm text-gray-500">
              You are viewing the dashboard as an MD. Pending AI-generated orders will appear in the right panel for your approval.
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-bold">Pending Approvals</CardTitle>
            <Badge variant="secondary" className="bg-[#C49A2A]/10 text-[#C49A2A]">{pendingOrders.length}</Badge>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            {pendingOrders.length === 0 ? (
              <div className="text-center py-6 text-gray-400">No pending approvals</div>
            ) : (
              pendingOrders.map(order => (
                <div key={order.id} className="p-3 border border-gray-100 rounded-xl bg-gray-50/50">
                  <div className="flex justify-between items-start mb-2">
                    <div className="font-medium text-sm text-[#1A1F1A]">{order.id}</div>
                    <div className="text-xs font-semibold text-[#2D5A27]">{formatINR(order.total)}</div>
                  </div>
                  <div className="text-xs text-[#6B7B6B] mb-3">
                    {order.orderedBy} ({order.role}) • {order.medicine}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="w-full bg-[#2D5A27] hover:bg-[#2D5A27]/90 text-white h-8" onClick={() => updateOrderStatus(order.id, "Approved")}>
                      <Check className="mr-1 h-3 w-3" /> Approve
                    </Button>
                    <Button size="sm" variant="outline" className="w-full text-[#E05252] border-red-100 hover:bg-red-50 h-8" onClick={() => updateOrderStatus(order.id, "Rejected")}>
                      <X className="mr-1 h-3 w-3" /> Reject
                    </Button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4">
          <CardTitle className="text-lg font-bold">Recent Sales</CardTitle>
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <Input placeholder="Search orders..." className="w-full sm:w-[200px]" />
            <Select defaultValue="all">
              <SelectTrigger className="w-[130px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Export</Button>
          </div>
        </CardHeader>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-gray-50">
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Ordered By</TableHead>
                <TableHead>Medicine</TableHead>
                <TableHead>Qty</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentSales.map((order) => (
                <TableRow key={order.id} className="hover:bg-gray-50/50 cursor-pointer transition-colors">
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-[#2D5A27]/10 text-[#2D5A27] flex items-center justify-center text-xs font-bold">
                        {order.orderedBy.charAt(0)}
                      </div>
                      <span className="text-sm">{order.orderedBy}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-[#6B7B6B]">{order.medicine || "Mixed Items"}</TableCell>
                  <TableCell>{order.products}</TableCell>
                  <TableCell className="font-semibold text-[#1A1F1A]">{formatINR(order.total)}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={
                      order.status === "Completed" ? "bg-[#D4EDDA] text-[#2D5A27] border-transparent" : 
                      "bg-[#C8E6E0] text-[#2D5A27] border-transparent"
                    }>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-[#6B7B6B]">{order.date}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-[#6B7B6B]"><Edit2 className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-[#E05252] hover:bg-red-50"><Trash2 className="h-4 w-4" /></Button>
                  </TableCell>
                </TableRow>
              ))}
              {recentSales.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-[#6B7B6B]">
                    No recent sales found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        <div className="p-4 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#6B7B6B]">Showing {recentSales.length} of {orders.length} entries</p>
          <div className="flex items-center gap-2">
            <Select defaultValue="5">
              <SelectTrigger className="w-[70px] h-8 text-xs">
                <SelectValue placeholder="Per page" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5</SelectItem>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="20">20</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex gap-1">
              <Button variant="outline" size="icon" className="h-8 w-8" disabled>{"<"}</Button>
              <Button variant="outline" size="icon" className="h-8 w-8 bg-[#2D5A27] text-white hover:bg-[#2D5A27] hover:text-white">1</Button>
              <Button variant="outline" size="icon" className="h-8 w-8">2</Button>
              <Button variant="outline" size="icon" className="h-8 w-8">{">"}</Button>
            </div>
          </div>
        </div>
      </Card>

      <AddProductModal open={showAddProduct} onOpenChange={setShowAddProduct} />
      <NewOrderModal open={showNewOrder} onOpenChange={setShowNewOrder} />
      <AddDoctorModal open={showAddDoctor} onOpenChange={setShowAddDoctor} />
    </div>
  );
}
