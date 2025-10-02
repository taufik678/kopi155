import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { ProductGrid } from "@/components/ProductGrid";
import { Footer } from "@/components/Footer";
import { CartDrawer, CartItemType } from "@/components/CartDrawer";
import { type Product } from "@/lib/products";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItemType[]>([]);
  const { toast } = useToast();

  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ['/api/products'],
  });

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        toast({
          title: "Ditambahkan ke keranjang",
          description: `${product.name} (${existing.quantity + 1}x)`,
        });
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      toast({
        title: "Ditambahkan ke keranjang",
        description: product.name,
      });
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
    toast({
      title: "Produk dihapus",
      description: "Produk telah dihapus dari keranjang",
    });
  };

  const handleCheckout = () => {
    const whatsappNumber = "6285745505725";
    let message = "Halo, saya ingin memesan:\n\n";
    
    cartItems.forEach((item) => {
      message += `- ${item.product.name} (${item.quantity}x) - Rp ${(item.product.price * item.quantity).toLocaleString('id-ID')}\n`;
    });
    
    const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const shipping = 15000;
    const total = subtotal + shipping;
    
    message += `\nSubtotal: Rp ${subtotal.toLocaleString('id-ID')}`;
    message += `\nOngkir: Rp ${shipping.toLocaleString('id-ID')}`;
    message += `\nTotal: Rp ${total.toLocaleString('id-ID')}`;
    
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    toast({
      title: "Menghubungkan ke WhatsApp",
      description: "Lanjutkan pemesanan melalui WhatsApp",
    });
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToProducts = () => {
    const productsSection = document.getElementById("products");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent mb-4"></div>
          <p className="text-muted-foreground">Memuat produk...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header cartItemCount={totalItems} onCartClick={() => setCartOpen(true)} />
      <main>
        <Hero onShopClick={scrollToProducts} />
        <Features />
        <div id="products">
          <ProductGrid
            products={products}
            onAddToCart={handleAddToCart}
            onProductClick={(product) => console.log("Product clicked:", product)}
          />
        </div>
      </main>
      <Footer />
      <CartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />
    </div>
  );
}
