import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Upload, Save, Database, Shield } from "lucide-react";

export default function Settings() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ title: "Settings saved successfully" });
    }, 800);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl">
      <div>
        <h1 className="text-3xl font-serif text-[#1A1F1A]">Settings</h1>
        <p className="text-[#6B7B6B] mt-1">Manage your application preferences and configurations.</p>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Company Information</CardTitle>
          <CardDescription>Update your company details and logo used in invoices.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-2xl bg-gray-50 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-[#6B7B6B] cursor-pointer hover:bg-gray-100 hover:border-[#4A8C42] transition-colors relative overflow-hidden">
              <Upload className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">Upload</span>
              <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" />
            </div>
            <div className="space-y-1">
              <h4 className="font-medium text-[#1A1F1A]">Company Logo</h4>
              <p className="text-xs text-[#6B7B6B]">Recommended size: 256x256px. Max 2MB.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Company Name</Label>
              <Input defaultValue="PharmaCore Pvt. Ltd." />
            </div>
            <div className="space-y-2">
              <Label>GST Number</Label>
              <Input defaultValue="08AABCB1234D1ZZ" />
            </div>
            <div className="space-y-2">
              <Label>Phone Number</Label>
              <Input defaultValue="+91 98765 43210" />
            </div>
            <div className="space-y-2">
              <Label>Email Address</Label>
              <Input defaultValue="info@pharmacore.com" type="email" />
            </div>
            <div className="col-span-1 md:col-span-2 space-y-2">
              <Label>Registered Address</Label>
              <Input defaultValue="45, Industrial Estate, Phase II, Jaipur, Rajasthan 302001" />
            </div>
          </div>
          
          <Button onClick={handleSave} disabled={loading} className="bg-[#2D5A27] text-white">
            {loading ? "Saving..." : <><Save className="w-4 h-4 mr-2" /> Save Company Info</>}
          </Button>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Notification Preferences</CardTitle>
            <CardDescription>Choose how you receive alerts.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base font-medium">Email Alerts</Label>
                <p className="text-sm text-[#6B7B6B]">Daily summaries and critical alerts.</p>
              </div>
              <Switch defaultChecked className="data-[state=checked]:bg-[#4A8C42]" />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base font-medium">SMS Notifications</Label>
                <p className="text-sm text-[#6B7B6B]">New orders and approvals.</p>
              </div>
              <Switch defaultChecked className="data-[state=checked]:bg-[#4A8C42]" />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base font-medium">Push Notifications</Label>
                <p className="text-sm text-[#6B7B6B]">In-app alerts for pending tasks.</p>
              </div>
              <Switch defaultChecked className="data-[state=checked]:bg-[#4A8C42]" />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base font-medium">Marketing Updates</Label>
                <p className="text-sm text-[#6B7B6B]">Feature announcements and news.</p>
              </div>
              <Switch className="data-[state=checked]:bg-[#4A8C42]" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Shield className="w-5 h-5 text-[#2D5A27]" /> Security & Access</CardTitle>
            <CardDescription>Update your password and secure your account.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Current Password</Label>
              <Input type="password" />
            </div>
            <div className="space-y-2">
              <Label>New Password</Label>
              <Input type="password" />
            </div>
            <div className="space-y-2">
              <Label>Confirm New Password</Label>
              <Input type="password" />
            </div>
            <Button variant="outline" className="w-full mt-2" onClick={handleSave}>Change Password</Button>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm border-[#C49A2A]/30">
        <CardHeader>
          <CardTitle>System Data</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-[#6B7B6B]">
            Download a full backup of your database (Products, Doctors, MRs, Orders).
          </div>
          <Button variant="secondary" className="bg-[#C49A2A]/10 text-[#C49A2A] hover:bg-[#C49A2A]/20" onClick={() => toast({ title: "Backup started. This might take a moment." })}>
            <Database className="w-4 h-4 mr-2" /> Backup Data
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
