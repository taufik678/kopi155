import { Leaf, Award, Truck, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Leaf,
    title: "100% Organik",
    description: "Kopi ditanam tanpa pestisida dengan metode organik alami",
  },
  {
    icon: Award,
    title: "Kualitas Premium",
    description: "Dipetik dan dipilih dengan teliti untuk hasil terbaik",
  },
  {
    icon: Truck,
    title: "Pengiriman Cepat",
    description: "Dikirim fresh langsung dari Wonosalam ke seluruh Indonesia",
  },
  {
    icon: Shield,
    title: "Langsung dari Petani",
    description: "Mendukung petani lokal dengan harga yang adil",
  },
];

export function Features() {
  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="border-0 shadow-none bg-transparent">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
