import { PrismaClient } from '@prisma/client';
import "dotenv/config";

const prisma = new PrismaClient();

async function main() {
  // Clear existing
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.doctorRequest.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();

  // Create Users
  const md = await prisma.user.create({
    data: {
      email: 'md@himeros.com',
      password: 'Himeros@123',
      name: 'Dr. Mehta',
      role: 'MD',
    },
  });

  const doctorData = [
    { email: 'dr.sharma.cardio@himeros.com', password: 'Cardio!Login99', name: 'Dr. Rajesh Sharma', role: 'Doctor', specialization: 'Cardiology', city: 'Mumbai', mobile: '9820011223' },
    { email: 'dr.verma.neuro@himeros.com', password: 'Neuro@Secure44', name: 'Dr. Ananya Verma', role: 'Doctor', specialization: 'Neurology', city: 'Delhi', mobile: '9811022334' },
    { email: 'dr.iyer.ortho@himeros.com', password: 'Ortho#Pass77', name: 'Dr. Karthik Iyer', role: 'Doctor', specialization: 'Orthopedics', city: 'Chennai', mobile: '9840033445' },
    { email: 'dr.reddy.gastro@himeros.com', password: 'Gastro$Auth22', name: 'Dr. Sneha Reddy', role: 'Doctor', specialization: 'Gastroenterology', city: 'Hyderabad', mobile: '9866044556' },
    { email: 'dr.das.pedia@himeros.com', password: 'Pedia*Safe88', name: 'Dr. Amit Das', role: 'Doctor', specialization: 'Pediatrics', city: 'Kolkata', mobile: '9830055667' },
    { email: 'dr.joshi.derma@himeros.com', password: 'Derma^Key11', name: 'Dr. Priya Joshi', role: 'Doctor', specialization: 'Dermatology', city: 'Pune', mobile: '9890066778' },
    { email: 'dr.patel.uro@himeros.com', password: 'Uro&Check55', name: 'Dr. Vikram Patel', role: 'Doctor', specialization: 'Urology', city: 'Ahmedabad', mobile: '9825077889' },
    { email: 'dr.singh.onco@himeros.com', password: 'Onco%Gate33', name: 'Dr. Neha Singh', role: 'Doctor', specialization: 'Oncology', city: 'Chandigarh', mobile: '9815088990' },
    { email: 'dr.kumar.endo@himeros.com', password: 'Endo(Lock66', name: 'Dr. Suresh Kumar', role: 'Doctor', specialization: 'Endocrinology', city: 'Bangalore', mobile: '9880099001' },
    { email: 'dr.bose.psych@himeros.com', password: 'Psych)Access12', name: 'Dr. Ramesh Bose', role: 'Doctor', specialization: 'Psychiatry', city: 'Jaipur', mobile: '9829010112' },
    { email: 'dr.mehta.ent@himeros.com', password: 'ENT_Vault89', name: 'Dr. Kavita Mehta', role: 'Doctor', specialization: 'ENT', city: 'Surat', mobile: '9879021223' },
    { email: 'dr.nair.gyno@himeros.com', password: 'Gyno-Portal45', name: 'Dr. Meena Nair', role: 'Doctor', specialization: 'Gynecology', city: 'Kochi', mobile: '9846032334' },
    { email: 'dr.khan.opthal@himeros.com', password: 'Eye+Sight76', name: 'Dr. Zaheer Khan', role: 'Doctor', specialization: 'Ophthalmology', city: 'Lucknow', mobile: '9839043445' },
    { email: 'dr.gupta.pulmo@himeros.com', password: 'Lungs=Breath23', name: 'Dr. Rakesh Gupta', role: 'Doctor', specialization: 'Pulmonology', city: 'Bhopal', mobile: '9893054556' },
    { email: 'dr.rao.nephro@himeros.com', password: 'Kidney~Care90', name: 'Dr. Anjali Rao', role: 'Doctor', specialization: 'Nephrology', city: 'Visakhapatnam', mobile: '9849065667' }
  ];

  for (const doc of doctorData) {
    await prisma.user.create({ data: doc });
  }

  // Create Products
  const products = [
    { name: "Cefixime 200mg", category: "Antibiotics", mrp: 120, salePrice: 95, discount: 20, packing: "10x10 Tabs", stock: 150, expiry: "12 Oct 2025" },
    { name: "Azithromycin 500mg", category: "Antibiotics", mrp: 110, salePrice: 85, discount: 22, packing: "5x6 Tabs", stock: 45, expiry: "05 Nov 2024" },
    { name: "Amoxicillin 250mg", category: "Antibiotics", mrp: 80, salePrice: 65, discount: 18, packing: "10x10 Caps", stock: 120, expiry: "10 Jan 2026" },
    { name: "Levofloxacin 500mg", category: "Antibiotics", mrp: 150, salePrice: 120, discount: 20, packing: "10x10 Tabs", stock: 80, expiry: "15 Mar 2025" },
    { name: "Doxycycline 100mg", category: "Antibiotics", mrp: 60, salePrice: 45, discount: 25, packing: "10x10 Caps", stock: 200, expiry: "01 Dec 2025" },
    
    { name: "Pantoprazole 40mg", category: "Antacids", mrp: 90, salePrice: 70, discount: 22, packing: "10x10 Caps", stock: 5, expiry: "20 Aug 2024" },
    { name: "Rabeprazole 20mg", category: "Antacids", mrp: 85, salePrice: 65, discount: 23, packing: "10x10 Tabs", stock: 60, expiry: "15 Sep 2025" },
    { name: "Omeprazole 20mg", category: "Antacids", mrp: 50, salePrice: 40, discount: 20, packing: "10x15 Caps", stock: 110, expiry: "22 Feb 2026" },
    
    { name: "Amlodipine 5mg", category: "Cardio", mrp: 40, salePrice: 32, discount: 20, packing: "10x15 Tabs", stock: 300, expiry: "11 Nov 2025" },
    { name: "Atorvastatin 10mg", category: "Cardio", mrp: 120, salePrice: 90, discount: 25, packing: "10x10 Tabs", stock: 150, expiry: "05 Oct 2025" },
    { name: "Rosuvastatin 20mg", category: "Cardio", mrp: 200, salePrice: 160, discount: 20, packing: "10x10 Tabs", stock: 90, expiry: "12 Dec 2026" },
    { name: "Telmisartan 40mg", category: "Cardio", mrp: 140, salePrice: 110, discount: 21, packing: "10x10 Tabs", stock: 180, expiry: "08 Aug 2025" },
    
    { name: "Metformin 500mg", category: "Anti-Diabetic", mrp: 30, salePrice: 24, discount: 20, packing: "10x15 Tabs", stock: 400, expiry: "01 Jan 2027" },
    { name: "Glimepiride 1mg", category: "Anti-Diabetic", mrp: 55, salePrice: 45, discount: 18, packing: "10x15 Tabs", stock: 250, expiry: "14 May 2026" },
    { name: "Teneligliptin 20mg", category: "Anti-Diabetic", mrp: 180, salePrice: 140, discount: 22, packing: "10x10 Tabs", stock: 100, expiry: "30 Jul 2025" },
    
    { name: "Paracetamol 650mg", category: "Analgesics", mrp: 25, salePrice: 20, discount: 20, packing: "10x15 Tabs", stock: 500, expiry: "10 Oct 2026" },
    { name: "Aceclofenac 100mg", category: "Analgesics", mrp: 60, salePrice: 45, discount: 25, packing: "10x10 Tabs", stock: 220, expiry: "15 Apr 2025" },
    { name: "Diclofenac 50mg", category: "Analgesics", mrp: 40, salePrice: 30, discount: 25, packing: "10x10 Tabs", stock: 310, expiry: "11 Jun 2026" },
    { name: "Ibuprofen 400mg", category: "Analgesics", mrp: 35, salePrice: 28, discount: 20, packing: "10x10 Tabs", stock: 280, expiry: "22 Sep 2025" },
    
    { name: "Multivitamin Caps", category: "Vitamins", mrp: 150, salePrice: 110, discount: 26, packing: "10x10 Caps", stock: 140, expiry: "05 May 2025" },
    { name: "Vitamin C 500mg", category: "Vitamins", mrp: 80, salePrice: 65, discount: 18, packing: "10x15 Tabs", stock: 350, expiry: "10 Nov 2025" },
    { name: "Calcium + D3", category: "Vitamins", mrp: 110, salePrice: 85, discount: 22, packing: "10x15 Tabs", stock: 190, expiry: "12 Dec 2025" },
    
    { name: "Levocetirizine 5mg", category: "Anti-Allergic", mrp: 50, salePrice: 40, discount: 20, packing: "10x10 Tabs", stock: 260, expiry: "20 Mar 2026" },
    { name: "Fexofenadine 120mg", category: "Anti-Allergic", mrp: 130, salePrice: 100, discount: 23, packing: "10x10 Tabs", stock: 110, expiry: "08 Aug 2025" },
    { name: "Montelukast 10mg", category: "Anti-Allergic", mrp: 170, salePrice: 130, discount: 23, packing: "10x10 Tabs", stock: 130, expiry: "17 Feb 2026" },
  ];

  for (const p of products) {
    await prisma.product.create({
      data: p
    });
  }

  console.log('Database seeded!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
