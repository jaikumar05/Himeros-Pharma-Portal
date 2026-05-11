import { useState } from "react";
import { formatINR } from "@/lib/format";
import { useApp, Order } from "@/lib/data-context";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Eye, Check, X } from "lucide-react";
import { NewOrderModal } from "@/components/modals/NewOrderModal";
import { OrderDetailModal } from "@/components/modals/OrderDetailModal";
import { cn } from "@/lib/utils";

export default function Orders() {
  const { orders, updateOrderStatus } = useApp();
  const [showNewOrder, setShowNewOrder] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [tab, setTab] = useState("all");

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
        <Button className="bg-[#2D5A27] text-white" onClick={() => setShowNewOrder(true)}>
          <Plus className="mr-2 h-4 w-4" /> New Order
        </Button>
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
                      <div className="font-semibold text-[#1A1F1A]">{order.id}</div>
                      <div className="text-xs text-[#6B7B6B]">{order.date}</div>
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
