import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  name: z.string().min(1, "Required"),
  address: z.string().min(1, "Required"),
  area: z.string().min(1, "Required"),
  mobile: z.string().min(10, "Required"),
  gstNo: z.string().min(1, "Required"),
  target: z.coerce.number().min(0, "Required"),
});

type FormValues = z.infer<typeof schema>;

export function AddStockistModal({ open, onOpenChange, onAdd }: { open: boolean; onOpenChange: (o: boolean) => void; onAdd: (data: any) => void }) {
  const { toast } = useToast();
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormValues) => {
    onAdd({
      ...data,
      sales: 0,
      returns: 0,
      discount: 10,
      balance: 0,
      status: "Active"
    });
    toast({ title: "Stockist added successfully!" });
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Stockist</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input {...register("name")} className={errors.name ? "border-red-500" : ""} />
            </div>
            <div className="space-y-2">
              <Label>Area</Label>
              <Input {...register("area")} className={errors.area ? "border-red-500" : ""} />
            </div>
            <div className="space-y-2 col-span-2">
              <Label>Address</Label>
              <Input {...register("address")} className={errors.address ? "border-red-500" : ""} />
            </div>
            <div className="space-y-2">
              <Label>Mobile</Label>
              <Input {...register("mobile")} className={errors.mobile ? "border-red-500" : ""} />
            </div>
            <div className="space-y-2">
              <Label>GST No</Label>
              <Input {...register("gstNo")} className={errors.gstNo ? "border-red-500" : ""} />
            </div>
            <div className="space-y-2">
              <Label>Target (₹)</Label>
              <Input type="number" {...register("target")} className={errors.target ? "border-red-500" : ""} />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" className="bg-[#2D5A27] text-white">Save Stockist</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
