import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";

const categories = [
  { name: "Antibiotics", count: 4, desc: "Bacterial infection treatments" },
  { name: "Antacids", count: 2, desc: "Acidity and reflux relievers" },
  { name: "Cardio", count: 1, desc: "Heart and blood pressure" },
  { name: "Anti-Diabetic", count: 1, desc: "Blood sugar management" },
  { name: "Analgesics", count: 1, desc: "Pain relievers and fever reducers" },
  { name: "Vitamins", count: 1, desc: "Supplements and nutrients" },
  { name: "Anti-Allergic", count: 2, desc: "Allergy symptom relief" },
];

export default function Categories() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-serif text-[#1A1F1A]">Product Categories</h1>
        <p className="text-[#6B7B6B] mt-1">Manage therapeutic segments and classifications.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {categories.map((cat, i) => (
          <Link key={i} href={`/products?category=${encodeURIComponent(cat.name)}`}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer border border-gray-100">
              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-[#1A1F1A]">{cat.name}</h3>
                  <Badge variant="secondary" className="bg-[#E8F3E6] text-[#2D5A27]">{cat.count}</Badge>
                </div>
                <p className="text-sm text-[#6B7B6B]">{cat.desc}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
