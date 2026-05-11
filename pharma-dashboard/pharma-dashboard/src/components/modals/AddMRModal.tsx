import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useApp } from "@/lib/data-context";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

const schema = z.object({
  empId: z.string().min(1, "Required"),
  name: z.string().min(1, "Required"),
  zone: z.string().min(1, "Required"),
  mobile: z.string().min(10, "Required"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  target: z.coerce.number().min(0, "Required"),
});

type FormValues = z.infer<typeof schema>;

export function AddMRModal({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { addMR } = useApp();
  const { toast } = useToast();
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormValues) => {
    addMR({
      ...data,
      email: data.email || "",
      joiningDate: format(new Date(), "dd MMM yyyy"),
      achieved: 0,
      incentive: 0,
      balance: 0,
      status: "Active"
    });
    toast({ title: "MR added successfully!" });
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New MR / Field Rep</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Employee ID</Label>
              <Input placeholder="MR006" {...register("empId")} className={errors.empId ? "border-red-500" : ""} />
            </div>
            <div className="space-y-2">
              <Label>Name</Label>
              <Input {...register("name")} className={errors.name ? "border-red-500" : ""} />
            </div>
            <div className="space-y-2">
              <Label>Working Area/Zone</Label>
              <Input {...register("zone")} className={errors.zone ? "border-red-500" : ""} />
            </div>
            <div className="space-y-2">
              <Label>Mobile</Label>
              <Input {...register("mobile")} className={errors.mobile ? "border-red-500" : ""} />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input type="email" {...register("email")} className={errors.email ? "border-red-500" : ""} />
            </div>
            <div className="space-y-2">
              <Label>Monthly Target (₹)</Label>
              <Input type="number" {...register("target")} className={errors.target ? "border-red-500" : ""} />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" className="bg-[#2D5A27] text-white">Save MR</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
