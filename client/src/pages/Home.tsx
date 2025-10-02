import { useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { ProductGrid } from "@/components/ProductGrid";
import { Footer } from "@/components/Footer";
import { CartDrawer, CartItemType } from "@/components/CartDrawer";
import { mockProducts, type Product } from "@/lib/products";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  // TODO: remove mock functionality - replace with API state management
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItemType[]>([]);
  const { toast } = useToast();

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
    toast({
      title: "Checkout",
      description: "Fitur checkout akan segera tersedia",
    });
    console.log("Checkout with items:", cartItems);
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToProducts = () => {
    const productsSection = document.getElementById("products");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header cartItemCount={totalItems} onCartClick={() => setCartOpen(true)} />
      <main>
        <Hero onShopClick={scrollToProducts} />
        <Features />
        <div id="products">
          <ProductGrid
            products={mockProducts}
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
