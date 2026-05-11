import React, { createContext, useContext, useState, ReactNode } from "react";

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
};

type AppData = {
  products: Product[];
  doctors: Doctor[];
  mrs: MR[];
  orders: Order[];
  addProduct: (p: Omit<Product, "id">) => void;
  updateProduct: (id: string, p: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addDoctor: (d: Omit<Doctor, "id">) => void;
  addMR: (m: Omit<MR, "id">) => void;
  addOrder: (o: Omit<Order, "id">) => void;
  updateOrderStatus: (id: string, status: Order["status"]) => void;
};

const initialProducts: Product[] = [
  { id: "1", name: "Cefixime 200mg", category: "Antibiotic", mrp: 120, salePrice: 95, discount: 20, packing: "10x10 Tabs", stock: 150, expiry: "12 Oct 2025", status: "Active" },
  { id: "2", name: "Azithromycin 500mg", category: "Antibiotic", mrp: 110, salePrice: 85, discount: 22, packing: "5x6 Tabs", stock: 45, expiry: "05 Nov 2024", status: "Active" },
  { id: "3", name: "Pantoprazole 40mg", category: "Antacid", mrp: 90, salePrice: 70, discount: 22, packing: "10x10 Caps", stock: 5, expiry: "20 Aug 2024", status: "Active" },
  { id: "4", name: "Metformin 500mg", category: "Anti-Diabetic", mrp: 60, salePrice: 45, discount: 25, packing: "15x10 Tabs", stock: 200, expiry: "15 Jan 2026", status: "Active" },
  { id: "5", name: "Atorvastatin 10mg", category: "Cardio", mrp: 140, salePrice: 110, discount: 21, packing: "10x10 Tabs", stock: 80, expiry: "30 Dec 2025", status: "Active" },
  { id: "6", name: "Amoxicillin 250mg", category: "Antibiotic", mrp: 85, salePrice: 65, discount: 23, packing: "10x10 Caps", stock: 120, expiry: "14 Feb 2025", status: "Active" },
  { id: "7", name: "Ciprofloxacin 500mg", category: "Antibiotic", mrp: 95, salePrice: 75, discount: 21, packing: "10x10 Tabs", stock: 65, expiry: "22 Mar 2025", status: "Active" },
  { id: "8", name: "Paracetamol 500mg", category: "Analgesic", mrp: 30, salePrice: 20, discount: 33, packing: "20x10 Tabs", stock: 500, expiry: "10 Jun 2026", status: "Active" },
  { id: "9", name: "Omeprazole 20mg", category: "Antacid", mrp: 55, salePrice: 40, discount: 27, packing: "15x10 Caps", stock: 15, expiry: "05 Sep 2024", status: "Active" },
  { id: "10", name: "Vitamin D3 60K", category: "Vitamin", mrp: 220, salePrice: 160, discount: 27, packing: "4x10 Caps", stock: 90, expiry: "18 Nov 2025", status: "Active" },
  { id: "11", name: "Cetirizine 10mg", category: "Anti-Allergic", mrp: 40, salePrice: 25, discount: 37, packing: "10x10 Tabs", stock: 300, expiry: "25 Oct 2026", status: "Active" },
  { id: "12", name: "Montelukast 10mg", category: "Anti-Allergic", mrp: 130, salePrice: 100, discount: 23, packing: "10x10 Tabs", stock: 110, expiry: "12 Jul 2025", status: "Active" },
];

const initialDoctors: Doctor[] = [
  { id: "1", name: "Dr. Rajesh Patel", specialization: "Cardiologist", mobile: "9876543210", email: "rajesh.patel@email.com", city: "Jaipur", experience: "15 Years", totalPurchase: 450000, balance: 25000, discount: 15 },
  { id: "2", name: "Dr. Anjali Sharma", specialization: "Pediatrician", mobile: "9876543211", email: "anjali.sharma@email.com", city: "Jodhpur", experience: "8 Years", totalPurchase: 210000, balance: 0, discount: 10 },
  { id: "3", name: "Dr. Vikram Singh", specialization: "Orthopedic", mobile: "9876543212", email: "vikram.singh@email.com", city: "Udaipur", experience: "20 Years", totalPurchase: 680000, balance: 55000, discount: 18 },
  { id: "4", name: "Dr. Sunita Verma", specialization: "Dermatologist", mobile: "9876543213", email: "sunita.verma@email.com", city: "Ajmer", experience: "12 Years", totalPurchase: 320000, balance: 12000, discount: 12 },
  { id: "5", name: "Dr. Amit Gupta", specialization: "General Medicine", mobile: "9876543214", email: "amit.gupta@email.com", city: "Kota", experience: "10 Years", totalPurchase: 150000, balance: 5000, discount: 10 },
  { id: "6", name: "Dr. Neha Desai", specialization: "Urologist", mobile: "9876543215", email: "neha.desai@email.com", city: "Jaipur", experience: "14 Years", totalPurchase: 540000, balance: 40000, discount: 15 },
];

const initialMRs: MR[] = [
  { id: "1", empId: "MR001", name: "Suresh Kumar", zone: "Jaipur Central", mobile: "9123456780", email: "suresh.k@pharmacore.com", joiningDate: "10 Jan 2021", target: 500000, achieved: 420000, incentive: 12000, balance: 0, status: "Active" },
  { id: "2", empId: "MR002", name: "Ramesh Choudhary", zone: "Udaipur East", mobile: "9123456781", email: "ramesh.c@pharmacore.com", joiningDate: "15 Mar 2022", target: 400000, achieved: 450000, incentive: 25000, balance: 5000, status: "Active" },
  { id: "3", empId: "MR003", name: "Manish Rathore", zone: "Jodhpur South", mobile: "9123456782", email: "manish.r@pharmacore.com", joiningDate: "05 May 2020", target: 600000, achieved: 580000, incentive: 15000, balance: 0, status: "Active" },
  { id: "4", empId: "MR004", name: "Pooja Sharma", zone: "Ajmer North", mobile: "9123456783", email: "pooja.s@pharmacore.com", joiningDate: "20 Aug 2023", target: 350000, achieved: 300000, incentive: 5000, balance: 0, status: "Active" },
  { id: "5", empId: "MR005", name: "Rahul Jain", zone: "Kota West", mobile: "9123456784", email: "rahul.j@pharmacore.com", joiningDate: "12 Feb 2021", target: 450000, achieved: 200000, incentive: 0, balance: 0, status: "Active" },
];

const initialOrders: Order[] = [
  { id: "ORD-001", date: "15 Oct 2023", orderedBy: "Dr. Rajesh Patel", role: "Doctor", products: 12, total: 45000, status: "Pending", medicine: "Azithromycin 500mg" },
  { id: "ORD-002", date: "14 Oct 2023", orderedBy: "Suresh Kumar", role: "MR", products: 5, total: 15000, status: "Approved", approvedBy: "Dr. Mehta" },
  { id: "ORD-003", date: "14 Oct 2023", orderedBy: "Dr. Vikram Singh", role: "Doctor", products: 20, total: 85000, status: "Pending", medicine: "Atorvastatin 10mg" },
  { id: "ORD-004", date: "13 Oct 2023", orderedBy: "Dr. Amit Gupta", role: "Doctor", products: 8, total: 22000, status: "Completed", approvedBy: "Dr. Mehta" },
  { id: "ORD-005", date: "12 Oct 2023", orderedBy: "Pooja Sharma", role: "MR", products: 15, total: 54000, status: "Rejected", approvedBy: "Dr. Mehta" },
  { id: "ORD-006", date: "12 Oct 2023", orderedBy: "Dr. Anjali Sharma", role: "Doctor", products: 4, total: 12000, status: "Pending", medicine: "Montelukast 10mg" },
  { id: "ORD-007", date: "10 Oct 2023", orderedBy: "Ramesh Choudhary", role: "MR", products: 10, total: 35000, status: "Completed", approvedBy: "Dr. Mehta" },
  { id: "ORD-008", date: "09 Oct 2023", orderedBy: "Dr. Neha Desai", role: "Doctor", products: 25, total: 110000, status: "Approved", approvedBy: "Dr. Mehta" },
];

const AppContext = createContext<AppData | undefined>(undefined);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [doctors, setDoctors] = useState<Doctor[]>(initialDoctors);
  const [mrs, setMRs] = useState<MR[]>(initialMRs);
  const [orders, setOrders] = useState<Order[]>(initialOrders);

  const addProduct = (p: Omit<Product, "id">) => {
    setProducts(prev => [...prev, { ...p, id: Math.random().toString(36).substr(2, 9) }]);
  };
  const updateProduct = (id: string, p: Partial<Product>) => {
    setProducts(prev => prev.map(prod => prod.id === id ? { ...prod, ...p } : prod));
  };
  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(prod => prod.id !== id));
  };
  const addDoctor = (d: Omit<Doctor, "id">) => {
    setDoctors(prev => [...prev, { ...d, id: Math.random().toString(36).substr(2, 9) }]);
  };
  const addMR = (m: Omit<MR, "id">) => {
    setMRs(prev => [...prev, { ...m, id: Math.random().toString(36).substr(2, 9) }]);
  };
  const addOrder = (o: Omit<Order, "id">) => {
    setOrders(prev => [{ ...o, id: `ORD-${Math.floor(Math.random() * 1000)}` }, ...prev]);
  };
  const updateOrderStatus = (id: string, status: Order["status"]) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status, approvedBy: "Dr. Mehta" } : o));
  };

  return (
    <AppContext.Provider value={{
      products, doctors, mrs, orders,
      addProduct, updateProduct, deleteProduct,
      addDoctor, addMR, addOrder, updateOrderStatus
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
