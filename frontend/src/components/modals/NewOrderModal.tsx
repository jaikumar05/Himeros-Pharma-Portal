import { useState, useMemo, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useApp } from "@/lib/data-context";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { Plus, X } from "lucide-react";
import { formatINR } from "@/lib/format";

export function NewOrderModal({ 
  open, 
  onOpenChange,
  initialProduct
}: { 
  open: boolean; 
  onOpenChange: (o: boolean) => void;
  initialProduct?: { productId: string, qty: number };
}) {
  const { doctors, mrs, products, addOrder } = useApp();
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [role, setRole] = useState<"Doctor" | "MR">("Doctor");
  const [orderedBy, setOrderedBy] = useState<string>("");
  const [orderProducts, setOrderProducts] = useState<{productId: string, qty: number}[]>([]);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (open) {
      if (initialProduct) {
        setOrderProducts([initialProduct]);
      } else {
        setOrderProducts([]);
      }
      if (user?.role === "Doctor") {
        setRole("Doctor");
        setOrderedBy(user.name);
      } else {
        setRole("Doctor");
        setOrderedBy("");
      }
      setNotes("");
    }
  }, [open, initialProduct, user]);

  const addLine = () => setOrderProducts([...orderProducts, { productId: "", qty: 1 }]);
  const removeLine = (idx: number) => setOrderProducts(orderProducts.filter((_, i) => i !== idx));

  const total = useMemo(() => {
    return orderProducts.reduce((acc, p) => {
      if (!p.productId) return acc;
      const product = products.find(prod => prod.id === p.productId);
      return acc + (product ? product.salePrice * p.qty : 0);
    }, 0);
  }, [orderProducts, products]);

  const onSubmit = () => {
    if (!orderedBy) {
      toast({ title: "Please select Doctor or MR", variant: "destructive" });
      return;
    }
    if (orderProducts.length === 0 || !orderProducts[0].productId) {
      toast({ title: "Please add at least one product", variant: "destructive" });
      return;
    }
    
    addOrder({
      date: new Date().toISOString(),
      orderedBy,
      role,
      products: orderProducts.reduce((acc, p) => acc + p.qty, 0),
      total,
      status: "Pending",
      medicine: products.find(p => p.id === orderProducts[0].productId)?.name,
      items: {
        create: orderProducts.map(op => ({
          productId: op.productId,
          productName: products.find(p => p.id === op.productId)?.name || "Product",
          quantity: op.qty,
          price: products.find(p => p.id === op.productId)?.salePrice || 0
        }))
      }
    });
    
    toast({ title: "Order submitted for approval!" });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>New Order</DialogTitle>
        </DialogHeader>
        <div className="space-y-6 py-4">
          {user?.role !== "Doctor" && (
            <div className="space-y-3">
              <Label>Ordered By</Label>
              <RadioGroup defaultValue="Doctor" onValueChange={(v) => setRole(v as any)} className="flex gap-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Doctor" id="r1" />
                  <Label htmlFor="r1">Doctor</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="MR" id="r2" />
                  <Label htmlFor="r2">MR</Label>
                </div>
              </RadioGroup>
              
              <Select value={orderedBy} onValueChange={setOrderedBy}>
                <SelectTrigger>
                  <SelectValue placeholder={`Select ${role}`} />
                </SelectTrigger>
                <SelectContent>
                  {role === "Doctor" 
                    ? doctors.map(d => <SelectItem key={d.id} value={d.name}>{d.name}</SelectItem>)
                    : mrs.map(m => <SelectItem key={m.id} value={m.name}>{m.name} ({m.empId})</SelectItem>)
                  }
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <Label>Products</Label>
              <Button variant="outline" size="sm" onClick={addLine}><Plus className="h-4 w-4 mr-1"/> Add Item</Button>
            </div>
            {orderProducts.map((line, idx) => (
              <div key={idx} className="flex gap-2 items-center">
                <Select value={line.productId} onValueChange={(v) => {
                  const newLines = [...orderProducts];
                  newLines[idx].productId = v;
                  setOrderProducts(newLines);
                }}>
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Select Product" />
                  </SelectTrigger>
                  <SelectContent>
                    {products.map(p => <SelectItem key={p.id} value={p.id}>{p.name} - {formatINR(p.salePrice)}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Input 
                  type="number" 
                  value={line.qty} 
                  onChange={(e) => {
                    const newLines = [...orderProducts];
                    newLines[idx].qty = parseInt(e.target.value) || 0;
                    setOrderProducts(newLines);
                  }}
                  className="w-20" 
                  min="1"
                />
                <Button variant="ghost" size="icon" onClick={() => removeLine(idx)} className="text-red-500"><X className="h-4 w-4" /></Button>
              </div>
            ))}
            {orderProducts.length === 0 && <p className="text-sm text-gray-500 text-center py-4">No products added.</p>}
          </div>

          <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg">
            <span className="font-semibold text-gray-700">Total Amount</span>
            <span className="text-xl font-bold text-[#2D5A27]">{formatINR(total)}</span>
          </div>

          <div className="space-y-2">
            <Label>Notes</Label>
            <Input placeholder="Any specific instructions..." value={notes} onChange={e => setNotes(e.target.value)} />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={onSubmit} className="bg-[#2D5A27] text-white">Submit for MD Approval</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
