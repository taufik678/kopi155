import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImg from '@assets/generated_images/Coffee_plantation_hero_image_e86dedcf.png';

interface HeroProps {
  onShopClick?: () => void;
}

export function Hero({ onShopClick }: HeroProps) {
  return (
    <section className="relative h-[500px] md:h-[600px] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
      </div>

      <div className="container relative mx-auto h-full flex items-center px-4 md:px-6">
        <div className="max-w-2xl text-white">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Kopi Premium Wonosalam
          </h1>
          <p className="text-lg md:text-xl mb-8 text-white/90">
            Nikmati cita rasa kopi berkualitas tinggi langsung dari perkebunan Wonosalam, Jombang. 
            100% asli dari petani lokal.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={onShopClick}
              data-testid="button-shop-now"
            >
              Belanja Sekarang
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-background/20 backdrop-blur-sm border-white/30 text-white hover:bg-background/30"
              data-testid="button-learn-more"
            >
              Pelajari Lebih Lanjut
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
