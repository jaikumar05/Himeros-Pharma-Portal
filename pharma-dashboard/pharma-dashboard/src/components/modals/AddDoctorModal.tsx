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
  specialization: z.string().min(1, "Required"),
  experience: z.string().min(1, "Required"),
  city: z.string().min(1, "Required"),
  mobile: z.string().min(10, "Required"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  discount: z.coerce.number().min(0, "Required"),
});

type FormValues = z.infer<typeof schema>;

export function AddDoctorModal({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { addDoctor } = useApp();
  const { toast } = useToast();
  
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { discount: 0 }
  });

  const onSubmit = (data: FormValues) => {
    addDoctor({
      ...data,
      email: data.email || "",
      totalPurchase: 0,
      balance: 0,
    });
    toast({ title: "Doctor added successfully!" });
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Doctor</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input placeholder="Dr. First Last" {...register("name")} className={errors.name ? "border-red-500" : ""} />
            </div>
            <div className="space-y-2">
              <Label>Specialization</Label>
              <Select onValueChange={(v) => setValue("specialization", v)}>
                <SelectTrigger className={errors.specialization ? "border-red-500" : ""}>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Cardiologist">Cardiologist</SelectItem>
                  <SelectItem value="Pediatrician">Pediatrician</SelectItem>
                  <SelectItem value="Orthopedic">Orthopedic</SelectItem>
                  <SelectItem value="Dermatologist">Dermatologist</SelectItem>
                  <SelectItem value="General Medicine">General Medicine</SelectItem>
                  <SelectItem value="Urologist">Urologist</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Experience</Label>
              <Input placeholder="e.g. 10 Years" {...register("experience")} className={errors.experience ? "border-red-500" : ""} />
            </div>
            <div className="space-y-2">
              <Label>City</Label>
              <Input {...register("city")} className={errors.city ? "border-red-500" : ""} />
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
              <Label>Discount (%)</Label>
              <Input type="number" {...register("discount")} className={errors.discount ? "border-red-500" : ""} />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" className="bg-[#2D5A27] text-white">Save Doctor</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
