import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Order, useApp } from "@/lib/data-context";
import { formatINR } from "@/lib/format";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle2, Clock, XCircle } from "lucide-react";

export function OrderDetailModal({ order, open, onOpenChange }: { order: Order | null; open: boolean; onOpenChange: (o: boolean) => void }) {
  const { products } = useApp();
  
  if (!order) return null;

  // Use real items from database if available, otherwise fallback to basic info
  const orderItems = order.items && order.items.length > 0 
    ? order.items.map(item => ({
        name: item.productName,
        qty: item.quantity,
        price: item.price
      }))
    : [{ name: order.medicine || "Mixed Items", qty: order.products, price: Math.floor(order.total / Math.max(1, order.products)) }];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle className="flex justify-between items-center pr-4">
            <span>Order {order.id}</span>
            <Badge className={
              order.status === "Completed" ? "bg-[#D4EDDA] text-[#2D5A27]" : 
              order.status === "Approved" ? "bg-[#C8E6E0] text-[#2D5A27]" : 
              order.status === "Rejected" ? "bg-[#F5D5D5] text-[#E05252]" : 
              "bg-[#C49A2A]/20 text-[#C49A2A]"
            }>{order.status}</Badge>
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-500">Date</span>
              <p className="font-medium text-[#1A1F1A]">{order.date}</p>
            </div>
            <div>
              <span className="text-gray-500">Ordered By ({order.role})</span>
              <p className="font-medium text-[#1A1F1A]">{order.orderedBy}</p>
            </div>
            {order.approvedBy && (
              <div>
                <span className="text-gray-500">Approved By</span>
                <p className="font-medium text-[#1A1F1A]">{order.approvedBy}</p>
              </div>
            )}
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Products</h4>
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader className="bg-gray-50">
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead className="text-right">Qty</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orderItems.map((item, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell className="text-right">{item.qty}</TableCell>
                      <TableCell className="text-right">{formatINR(item.price)}</TableCell>
                      <TableCell className="text-right font-semibold">{formatINR(item.qty * item.price)}</TableCell>
                    </TableRow>
                  ))}
                  <TableRow className="bg-gray-50/50">
                    <TableCell colSpan={3} className="text-right font-semibold text-gray-600">Total Amount</TableCell>
                    <TableCell className="text-right font-bold text-[#2D5A27]">{formatINR(order.total)}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Timeline</h4>
            <div className="space-y-4 pl-2">
              <div className="flex gap-3">
                <Clock className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Order Placed</p>
                  <p className="text-xs text-gray-500">{order.date} 10:30 AM</p>
                </div>
              </div>
              {(order.status === "Approved" || order.status === "Completed") && (
                <div className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#2D5A27] mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Approved by MD</p>
                    <p className="text-xs text-gray-500">{order.date} 11:15 AM</p>
                  </div>
                </div>
              )}
              {order.status === "Rejected" && (
                <div className="flex gap-3">
                  <XCircle className="h-5 w-5 text-[#E05252] mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Rejected by MD</p>
                    <p className="text-xs text-gray-500">{order.date} 11:15 AM</p>
                  </div>
                </div>
              )}
              {order.status === "Completed" && (
                <div className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#2D5A27] mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Delivered</p>
                    <p className="text-xs text-gray-500">{order.date} 02:40 PM</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
