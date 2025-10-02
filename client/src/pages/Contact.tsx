import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Contact() {
  const whatsappNumber = "6285745505725";

  const handleWhatsAppClick = () => {
    const message = "Halo, saya ingin bertanya tentang Kopi Wonosalam";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header cartItemCount={0} />
      <main>
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
                Hubungi Kami
              </h1>
              <p className="text-lg text-muted-foreground">
                Ada pertanyaan atau ingin memesan? Kami siap membantu Anda
              </p>
            </div>

            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <Card className="hover-elevate transition-all">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary shrink-0">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Alamat</h3>
                      <p className="text-muted-foreground">
                        Wonosalam, Jombang<br />
                        Jawa Timur, Indonesia
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-elevate transition-all">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary shrink-0">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Telepon</h3>
                      <a 
                        href="tel:+6285745505725" 
                        className="text-muted-foreground hover:text-foreground transition-colors"
                        data-testid="link-phone-number"
                      >
                        +62 857-4550-5725
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-elevate transition-all">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary shrink-0">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Email</h3>
                      <a 
                        href="mailto:info@kopiwonosalam.com" 
                        className="text-muted-foreground hover:text-foreground transition-colors"
                        data-testid="link-email-address"
                      >
                        info@kopiwonosalam.com
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-elevate transition-all bg-primary/5 border-primary/20">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary shrink-0">
                      <MessageCircle className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">WhatsApp</h3>
                      <p className="text-muted-foreground mb-3">
                        Chat langsung dengan kami
                      </p>
                      <Button 
                        onClick={handleWhatsAppClick}
                        className="bg-[#25D366] hover:bg-[#20BA5A] text-white"
                        data-testid="button-whatsapp"
                      >
                        <MessageCircle className="mr-2 h-4 w-4" />
                        Chat WhatsApp
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="max-w-2xl mx-auto text-center p-8 bg-card rounded-md border">
              <h3 className="font-serif text-2xl font-bold mb-4">
                Jam Operasional
              </h3>
              <div className="space-y-2 text-muted-foreground">
                <p>Senin - Jumat: 08.00 - 17.00 WIB</p>
                <p>Sabtu: 08.00 - 15.00 WIB</p>
                <p>Minggu: Libur</p>
              </div>
              <p className="mt-6 text-sm text-muted-foreground">
                Untuk pemesanan diluar jam operasional, silakan hubungi kami via WhatsApp. 
                Kami akan merespon sesegera mungkin.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
