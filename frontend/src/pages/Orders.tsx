import { useState } from "react";
import { formatINR } from "@/lib/format";
import { useAuth } from "@/lib/auth-context";
import { useApp, Order } from "@/lib/data-context";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Eye, Check, X, Package } from "lucide-react";
import { NewOrderModal } from "@/components/modals/NewOrderModal";
import { OrderDetailModal } from "@/components/modals/OrderDetailModal";
import { cn } from "@/lib/utils";

function DoctorTracking({ orders, user }: { orders: Order[], user: any }) {
  const myOrders = orders.filter(o => o.orderedBy === user.name);

  const getStepStatus = (orderStatus: string, step: string) => {
    const statuses = ["Pending", "Approved", "Completed"];
    const currentIndex = statuses.indexOf(orderStatus);
    const stepIndex = statuses.indexOf(step);
    
    if (orderStatus === "Rejected") return step === "Pending" ? "complete" : "error";
    if (currentIndex >= stepIndex) return "complete";
    return "pending";
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-serif text-[#1A1F1A]">Order Tracking</h1>
      </div>

      <div className="grid gap-6">
        {myOrders.map(order => (
          <div key={order.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 relative overflow-hidden">
            {/* Decorative background accent */}
            <div className={`absolute top-0 right-0 w-32 h-32 opacity-5 rounded-bl-full ${
                order.status === "Completed" ? "bg-[#2D5A27]" :
                order.status === "Approved" ? "bg-[#4A8C42]" :
                order.status === "Rejected" ? "bg-[#E05252]" :
                "bg-[#C49A2A]"
            }`} />

            <div className="flex flex-col sm:flex-row justify-between items-start mb-8 gap-4 relative z-10">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-xl font-bold text-[#1A1F1A]">Order #{order.id.split('-')[0]}</h3>
                  <Badge variant="outline" className={`border-0 ${
                    order.status === "Completed" ? "bg-[#D4EDDA] text-[#2D5A27]" :
                    order.status === "Approved" ? "bg-[#C8E6E0] text-[#2D5A27]" :
                    order.status === "Rejected" ? "bg-[#F5D5D5] text-[#E05252]" :
                    "bg-[#FFF3CD] text-[#856404]"
                  }`}>
                    {order.status}
                  </Badge>
                </div>
                <p className="text-sm text-[#6B7B6B]">{new Date(order.date).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })} • {order.products} items • {formatINR(order.total)}</p>
                <p className="text-sm font-semibold text-[#2D5A27] mt-2 flex items-center gap-1.5">
                  <Package className="w-4 h-4" /> {order.medicine || "Mixed Items"}
                </p>
              </div>
            </div>

            {/* Tracking Timeline */}
            <div className="relative pt-4 px-2 sm:px-8 max-w-3xl mx-auto">
              {/* Connection Lines Background */}
              <div className="absolute top-[34px] left-[10%] right-[10%] sm:left-[15%] sm:right-[15%] h-[3px] bg-gray-100 -z-10 rounded-full" />
              
              {/* Dynamic Connection Lines (Green) */}
              <div className={`absolute top-[34px] left-[10%] sm:left-[15%] h-[3px] bg-[#2D5A27] transition-all duration-1000 -z-10 rounded-full ${
                order.status === "Completed" ? "w-[80%] sm:w-[70%]" :
                order.status === "Approved" ? "w-[40%] sm:w-[35%]" :
                "w-0"
              }`} />

              <div className="flex justify-between relative z-10">
                {/* Step 1 */}
                <div className="flex flex-col items-center gap-3 w-16">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-sm transition-colors duration-500 ${
                    getStepStatus(order.status, "Pending") === "complete" ? "bg-[#2D5A27] text-white shadow-[#2D5A27]/20" : "bg-white border-2 border-gray-200 text-gray-400"
                  }`}>
                    1
                  </div>
                  <span className={`text-xs font-semibold ${getStepStatus(order.status, "Pending") === "complete" ? "text-[#1A1F1A]" : "text-gray-400"}`}>Placed</span>
                </div>

                {/* Step 2 */}
                <div className="flex flex-col items-center gap-3 w-16">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-sm transition-colors duration-500 ${
                    getStepStatus(order.status, "Approved") === "complete" ? "bg-[#2D5A27] text-white shadow-[#2D5A27]/20" : 
                    order.status === "Rejected" ? "bg-[#E05252] text-white shadow-[#E05252]/20" : 
                    "bg-white border-2 border-gray-200 text-gray-400"
                  }`}>
                    {order.status === "Rejected" ? "X" : "2"}
                  </div>
                  <span className={`text-xs font-semibold ${
                    getStepStatus(order.status, "Approved") === "complete" ? "text-[#1A1F1A]" : 
                    order.status === "Rejected" ? "text-[#E05252]" : 
                    "text-gray-400"
                  }`}>
                    {order.status === "Rejected" ? "Rejected" : "Approved"}
                  </span>
                </div>

                {/* Step 3 */}
                <div className="flex flex-col items-center gap-3 w-16">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-sm transition-colors duration-500 ${
                    getStepStatus(order.status, "Completed") === "complete" ? "bg-[#2D5A27] text-white shadow-[#2D5A27]/20" : "bg-white border-2 border-gray-200 text-gray-400"
                  }`}>
                    3
                  </div>
                  <span className={`text-xs font-semibold ${getStepStatus(order.status, "Completed") === "complete" ? "text-[#1A1F1A]" : "text-gray-400"}`}>Delivered</span>
                </div>
              </div>
            </div>

          </div>
        ))}

        {myOrders.length === 0 && (
          <div className="text-center py-16 text-[#6B7B6B] bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
            <Package className="w-12 h-12 text-gray-300 mb-4" />
            <h3 className="text-lg font-bold text-[#1A1F1A] mb-1">No orders yet</h3>
            <p className="text-sm">When you place an order, you can track its status here.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Orders() {
  const { user } = useAuth();
  const { orders, updateOrderStatus } = useApp();
  const [showNewOrder, setShowNewOrder] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [tab, setTab] = useState("all");

  if (user?.role === "Doctor") {
    return <DoctorTracking orders={orders} user={user} />;
  }

  const filteredOrders = orders.filter(o => tab === "all" || o.status.toLowerCase() === tab);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completed": return "bg-[#D4EDDA] text-[#2D5A27] border-transparent";
      case "Approved": return "bg-[#C8E6E0] text-[#2D5A27] border-transparent";
      case "Rejected": return "bg-[#F5D5D5] text-[#E05252] border-transparent";
      case "Pending": return "bg-[#C49A2A]/20 text-[#C49A2A] border-transparent";
      default: return "";
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-serif text-[#1A1F1A]">Orders</h1>
        {user?.role !== "MD" && (
          <Button className="bg-[#2D5A27] text-white" onClick={() => setShowNewOrder(true)}>
            <Plus className="mr-2 h-4 w-4" /> New Order
          </Button>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
        <Tabs value={tab} onValueChange={setTab} className="w-full">
          <div className="px-4 pt-4 border-b border-gray-100">
            <TabsList className="bg-transparent h-auto p-0 flex gap-6 justify-start w-full overflow-x-auto">
              {["all", "pending", "approved", "rejected", "completed"].map((t) => (
                <TabsTrigger 
                  key={t} 
                  value={t}
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#2D5A27] data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-3 px-1 capitalize"
                >
                  {t}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow>
                  <TableHead>Order ID / Date</TableHead>
                  <TableHead>Ordered By</TableHead>
                  <TableHead className="text-center">Products</TableHead>
                  <TableHead className="text-right">Total Amount</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                  <TableHead>Approved By</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => (
                  <TableRow key={order.id} className={cn("hover:bg-gray-50/50", order.status === "Pending" && "border-l-4 border-l-[#C49A2A]")}>
                    <TableCell>
                      <div className="font-semibold text-[#1A1F1A]">{order.id.split('-')[0]}</div>
                      <div className="text-xs text-[#6B7B6B]">{new Date(order.date).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{order.orderedBy}</div>
                      <div className="text-xs text-[#6B7B6B]">{order.role}</div>
                    </TableCell>
                    <TableCell className="text-center font-medium">{order.products}</TableCell>
                    <TableCell className="text-right font-bold text-[#1A1F1A]">{formatINR(order.total)}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline" className={getStatusBadge(order.status)}>
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-[#6B7B6B]">{order.approvedBy || "-"}</TableCell>
                    <TableCell className="text-right">
                      {order.status === "Pending" ? (
                        <div className="flex justify-end gap-2">
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-[#2D5A27] hover:bg-[#D4EDDA]" onClick={() => updateOrderStatus(order.id, "Approved")}>
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-[#E05252] hover:bg-[#F5D5D5]" onClick={() => updateOrderStatus(order.id, "Rejected")}>
                            <X className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-[#6B7B6B]" onClick={() => setSelectedOrder(order)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <Button variant="ghost" size="sm" className="text-[#4A8C42]" onClick={() => setSelectedOrder(order)}>
                          <Eye className="mr-2 h-4 w-4" /> View
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
                {filteredOrders.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-12 text-[#6B7B6B]">
                      No orders found in this category.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </Tabs>
      </div>

      <NewOrderModal open={showNewOrder} onOpenChange={setShowNewOrder} />
      <OrderDetailModal order={selectedOrder} open={!!selectedOrder} onOpenChange={(o) => !o && setSelectedOrder(null)} />
    </div>
  );
}
