import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Coffee, Heart, Users, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Header cartItemCount={0} />
      <main>
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
                Tentang Kopi Wonosalam
              </h1>
              <p className="text-lg text-muted-foreground">
                Kami adalah petani kopi lokal dari Wonosalam, Jombang yang berkomitmen untuk 
                menghadirkan kopi berkualitas tinggi langsung dari kebun ke cangkir Anda.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <Card>
                <CardContent className="p-8">
                  <Coffee className="h-12 w-12 text-primary mb-4" />
                  <h3 className="font-serif text-2xl font-bold mb-4">Cerita Kami</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Wonosalam adalah daerah pegunungan di Jombang, Jawa Timur yang terkenal 
                    dengan perkebunan kopinya. Dengan ketinggian ideal dan iklim yang sempurna, 
                    kawasan ini menghasilkan biji kopi dengan cita rasa yang istimewa. Kami 
                    adalah generasi petani kopi yang telah merawat kebun ini selama puluhan tahun.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <Heart className="h-12 w-12 text-primary mb-4" />
                  <h3 className="font-serif text-2xl font-bold mb-4">Filosofi Kami</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Kami percaya bahwa kopi berkualitas dimulai dari perawatan yang penuh kasih. 
                    Setiap biji kopi dipilih dengan teliti, diproses dengan hati-hati, dan 
                    dipanggang dengan sempurna untuk menghasilkan rasa terbaik. Kami juga 
                    berkomitmen untuk praktik pertanian yang berkelanjutan dan ramah lingkungan.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="max-w-4xl mx-auto">
              <h2 className="font-serif text-3xl font-bold text-center mb-12">
                Mengapa Memilih Kami?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    <Users className="h-8 w-8" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Langsung dari Petani</h3>
                  <p className="text-sm text-muted-foreground">
                    Tanpa perantara, harga lebih adil untuk petani dan pelanggan
                  </p>
                </div>

                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    <Award className="h-8 w-8" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Kualitas Premium</h3>
                  <p className="text-sm text-muted-foreground">
                    Hanya biji kopi terbaik yang dipilih dan diproses dengan sempurna
                  </p>
                </div>

                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    <Coffee className="h-8 w-8" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">100% Organik</h3>
                  <p className="text-sm text-muted-foreground">
                    Ditanam tanpa pestisida dengan metode organik alami
                  </p>
                </div>
              </div>
            </div>

            <div className="max-w-3xl mx-auto mt-16 p-8 bg-card rounded-md border">
              <h3 className="font-serif text-2xl font-bold mb-4 text-center">
                Komitmen Kami
              </h3>
              <p className="text-muted-foreground leading-relaxed text-center">
                Kami berkomitmen untuk terus meningkatkan kualitas kopi kami dan memberikan 
                pengalaman terbaik bagi para pecinta kopi. Dengan mendukung kami, Anda juga 
                turut mendukung kehidupan petani lokal dan melestarikan budaya pertanian kopi 
                Indonesia.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
