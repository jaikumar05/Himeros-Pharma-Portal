import { useState } from "react";
import { useApp } from "@/lib/data-context";
import { formatINR } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit2, Trash2, ShoppingCart } from "lucide-react";
import { AddProductModal } from "@/components/modals/AddProductModal";
import { NewOrderModal } from "@/components/modals/NewOrderModal";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

export default function Products() {
  const { products, deleteProduct } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<{ productId: string, qty: number } | undefined>();
  const [search, setSearch] = useState("");
  const query = new URLSearchParams(window.location.search);
  const initialCategory = query.get("category") || "all";
  const [category, setCategory] = useState(initialCategory);
  const { toast } = useToast();

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "all" || p.category === category)
  );
  
  const uniqueCategories = Array.from(new Set(products.map(p => p.category)));

  const handleDelete = (id: string) => {
    deleteProduct(id);
    toast({ title: "Product deleted" });
  };

  const handleOrder = (id: string) => {
    setSelectedProduct({ productId: id, qty: 1 });
    setOrderModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-serif text-[#1A1F1A]">Products</h1>
        <Button className="bg-[#2D5A27] text-white" onClick={() => setShowAdd(true)}>
          <Plus className="mr-2 h-4 w-4" /> Add Product
        </Button>
      </div>

      <div className="flex gap-4">
        <Input 
          placeholder="Search products..." 
          className="max-w-sm bg-white" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-[180px] bg-white"><SelectValue placeholder="Category" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            {uniqueCategories.map(c => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredProducts.map(p => (
          <div key={p.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-[#1A1F1A] truncate pr-2">{p.name}</h3>
              <Badge variant="outline" className="text-xs bg-gray-50 shrink-0">{p.category}</Badge>
            </div>
            
            <div className="space-y-1 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-[#2D5A27]">{formatINR(p.salePrice)}</span>
                <span className="text-sm text-gray-400 line-through">{formatINR(p.mrp)}</span>
                <Badge className="bg-[#C49A2A] text-white text-[10px] ml-auto">{p.discount}% OFF</Badge>
              </div>
            </div>

            <div className="text-sm text-[#6B7B6B] space-y-1 mb-4 flex-1">
              <div className="flex justify-between"><span>Packing:</span> <span className="font-medium text-[#1A1F1A]">{p.packing}</span></div>
              <div className="flex justify-between">
                <span>Stock:</span> 
                <span className={`font-medium ${p.stock > 50 ? 'text-[#2D5A27]' : p.stock > 10 ? 'text-[#C49A2A]' : 'text-[#E05252]'}`}>
                  {p.stock} units
                </span>
              </div>
              <div className="flex justify-between"><span>Expiry:</span> <span className="font-medium text-[#1A1F1A]">{p.expiry}</span></div>
            </div>

            <div className="flex gap-2 pt-3 border-t border-gray-100 mt-auto">
              <Button variant="default" size="sm" className="flex-1 bg-[#2D5A27] hover:bg-[#4A8C42] text-white" onClick={() => handleOrder(p.id)}>
                <ShoppingCart className="h-4 w-4 mr-2" /> Order
              </Button>
              <Button variant="ghost" size="sm" className="px-2 border border-gray-200"><Edit2 className="h-4 w-4 text-gray-500" /></Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="ghost" size="sm" className="px-2 border border-red-100 text-[#E05252] hover:text-[#E05252] hover:bg-red-50"><Trash2 className="h-4 w-4" /></Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => handleDelete(p.id)} className="bg-[#E05252] text-white">Delete</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        ))}
      </div>

      <AddProductModal open={showAdd} onOpenChange={setShowAdd} />
      <NewOrderModal open={orderModalOpen} onOpenChange={setOrderModalOpen} initialProduct={selectedProduct} />
    </div>
  );
}
