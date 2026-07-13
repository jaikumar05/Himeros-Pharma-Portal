import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useApp } from "@/lib/data-context";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  name: z.string().min(1, "Required"),
  category: z.string().min(1, "Required"),
  mrp: z.coerce.number().min(1, "Required"),
  salePrice: z.coerce.number().min(1, "Required"),
  discount: z.coerce.number().min(0, "Required"),
  packing: z.string().min(1, "Required"),
  stock: z.coerce.number().min(0, "Required"),
  expiry: z.string().min(1, "Required"),
});

type FormValues = z.infer<typeof schema>;

export function AddProductModal({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { addProduct } = useApp();
  const { toast } = useToast();
  
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { discount: 0, stock: 0 }
  });

  const onSubmit = (data: FormValues) => {
    addProduct({ ...data, status: "Active" });
    toast({ title: "Product added successfully!" });
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Product</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input {...register("name")} className={errors.name ? "border-red-500" : ""} />
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <Select onValueChange={(v) => setValue("category", v)}>
                <SelectTrigger className={errors.category ? "border-red-500" : ""}>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Antibiotic">Antibiotic</SelectItem>
                  <SelectItem value="Antacid">Antacid</SelectItem>
                  <SelectItem value="Cardio">Cardio</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>MRP (₹)</Label>
              <Input type="number" {...register("mrp")} className={errors.mrp ? "border-red-500" : ""} />
            </div>
            <div className="space-y-2">
              <Label>Sale Price (₹)</Label>
              <Input type="number" {...register("salePrice")} className={errors.salePrice ? "border-red-500" : ""} />
            </div>
            <div className="space-y-2">
              <Label>Discount (%)</Label>
              <Input type="number" {...register("discount")} className={errors.discount ? "border-red-500" : ""} />
            </div>
            <div className="space-y-2">
              <Label>Packing</Label>
              <Select onValueChange={(v) => setValue("packing", v)}>
                <SelectTrigger className={errors.packing ? "border-red-500" : ""}>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10x10 Tabs">10x10 Tabs</SelectItem>
                  <SelectItem value="Box">Box</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Stock Qty</Label>
              <Input type="number" {...register("stock")} className={errors.stock ? "border-red-500" : ""} />
            </div>
            <div className="space-y-2">
              <Label>Expiry Date</Label>
              <Input type="date" {...register("expiry")} className={errors.expiry ? "border-red-500" : ""} />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" className="bg-[#2D5A27] text-white">Save Product</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
