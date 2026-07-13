import React, { createContext, useContext, useState, useEffect, ReactNode, useRef } from "react";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/hooks/use-toast";

const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? "" : "http://localhost:5000");

export type Product = {
  id: string;
  name: string;
  category: string;
  mrp: number;
  salePrice: number;
  discount: number;
  packing: string;
  stock: number;
  expiry: string;
  status: "Active" | "Inactive";
};

export type Doctor = {
  id: string;
  name: string;
  specialization: string;
  mobile: string;
  email: string;
  city: string;
  experience: string;
  totalPurchase: number;
  balance: number;
  discount: number;
};

// Keeping MR for compatibility with some UI components that we might not have fully removed
export type MR = {
  id: string;
  empId: string;
  name: string;
  zone: string;
  mobile: string;
  email: string;
  joiningDate: string;
  target: number;
  achieved: number;
  incentive: number;
  balance: number;
  status: "Active" | "Resigned";
};

export type OrderItemType = {
  id?: string;
  productId: string;
  productName: string;
  quantity: number;
  price: number;
};

export type Order = {
  id: string;
  date: string;
  orderedBy: string; // Doctor or MR name
  role: "Doctor" | "MR";
  products: number; // Count of items
  total: number;
  status: "Pending" | "Approved" | "Rejected" | "Completed";
  approvedBy?: string;
  medicine?: string; // For the dashboard pending card
  items?: OrderItemType[];
};

type AppData = {
  products: Product[];
  doctors: Doctor[];
  mrs: MR[];
  orders: Order[];
  addProduct: (p: Omit<Product, "id">) => Promise<void>;
  updateProduct: (id: string, p: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  addDoctor: (d: Omit<Doctor, "id">) => Promise<void>;
  addMR: (m: Omit<MR, "id">) => void;
  addOrder: (o: any) => Promise<void>;
  updateOrderStatus: (id: string, status: Order["status"]) => Promise<void>;
  fetchOrders: () => Promise<void>;
};

const AppContext = createContext<AppData | undefined>(undefined);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [mrs, setMRs] = useState<MR[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  
  const { user } = useAuth();
  const { toast } = useToast();
  const prevOrdersRef = useRef<Order[]>([]);

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_URL}/api/products`);
      if (res.ok) {
        setProducts(await res.json());
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchDoctors = async () => {
    try {
      const res = await fetch(`${API_URL}/api/doctors`);
      if (res.ok) {
        setDoctors(await res.json());
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${API_URL}/api/orders`);
      if (res.ok) {
        const fetchedOrders: Order[] = await res.json();
        
        // Notification logic for Doctor role
        if (user?.role === "Doctor" && prevOrdersRef.current.length > 0) {
          fetchedOrders.forEach(newOrder => {
            if (newOrder.orderedBy === user.name) {
              const oldOrder = prevOrdersRef.current.find(o => o.id === newOrder.id);
              if (oldOrder && oldOrder.status === "Pending" && newOrder.status === "Approved") {
                toast({ 
                  title: "Order Approved! 🎉", 
                  description: `Your order for ${newOrder.medicine || "items"} has been approved by the MD.` 
                });
              }
            }
          });
        }
        
        prevOrdersRef.current = fetchedOrders;
        setOrders(fetchedOrders);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchDoctors();
    fetchOrders();

    const interval = setInterval(() => {
      fetchOrders();
    }, 10000); // Poll every 10 seconds

    return () => clearInterval(interval);
  }, [user]);

  const addProduct = async (p: Omit<Product, "id">) => {
    try {
      const res = await fetch(`${API_URL}/api/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(p)
      });
      if (res.ok) {
        const newProd = await res.json();
        setProducts(prev => [...prev, newProd]);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const updateProduct = async (id: string, p: Partial<Product>) => {
    try {
      const res = await fetch(`${API_URL}/api/products/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(p)
      });
      if (res.ok) {
        const updatedProd = await res.json();
        setProducts(prev => prev.map(prod => prod.id === id ? updatedProd : prod));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      const res = await fetch(`${API_URL}/api/products/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        setProducts(prev => prev.filter(prod => prod.id !== id));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const addDoctor = async (d: Omit<Doctor, "id">) => {
    try {
      const res = await fetch(`${API_URL}/api/doctors`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(d)
      });
      if (res.ok) {
        const newDoc = await res.json();
        setDoctors(prev => [...prev, newDoc]);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const addMR = (m: Omit<MR, "id">) => {
    setMRs(prev => [...prev, { ...m, id: Math.random().toString(36).substr(2, 9) }]);
  };

  const addOrder = async (o: Omit<Order, "id">) => {
    try {
      const res = await fetch(`${API_URL}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(o)
      });
      if (res.ok) {
        const newOrder = await res.json();
        setOrders(prev => [newOrder, ...prev]);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const updateOrderStatus = async (id: string, status: Order["status"]) => {
    try {
      const res = await fetch(`${API_URL}/api/orders/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, approvedBy: "MD" }) // In real app, user.name
      });
      if (res.ok) {
        const updatedOrder = await res.json();
        setOrders(prev => prev.map(o => o.id === id ? updatedOrder : o));
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <AppContext.Provider value={{
      products, doctors, mrs, orders,
      addProduct, updateProduct, deleteProduct,
      addDoctor, addMR, addOrder, updateOrderStatus, fetchOrders
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppDataProvider");
  }
  return context;
}
