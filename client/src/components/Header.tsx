import { ShoppingCart, Menu, Coffee, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "./ThemeToggle";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "wouter";

interface HeaderProps {
  cartItemCount?: number;
  onCartClick?: () => void;
}

export function Header({ cartItemCount = 0, onCartClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 hover-elevate rounded-md px-2 py-1" data-testid="link-home">
          <Coffee className="h-6 w-6 text-primary" />
          <span className="font-serif text-xl font-bold text-foreground">
            Kopi Wonosalam
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors" data-testid="link-beranda">
            Beranda
          </Link>
          <Link href="/products" className="text-sm font-medium text-foreground hover:text-primary transition-colors" data-testid="link-produk">
            Produk
          </Link>
          <Link href="/about" className="text-sm font-medium text-foreground hover:text-primary transition-colors" data-testid="link-tentang">
            Tentang Kami
          </Link>
          <Link href="/contact" className="text-sm font-medium text-foreground hover:text-primary transition-colors" data-testid="link-kontak">
            Kontak
          </Link>
          <Link href="/dashboard" className="text-sm font-medium text-foreground hover:text-primary transition-colors" data-testid="link-dashboard">
            Dashboard
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {onCartClick && (
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={onCartClick}
              data-testid="button-cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -right-1 -top-1 h-5 min-w-5 rounded-full px-1 text-xs"
                  data-testid="badge-cart-count"
                >
                  {cartItemCount}
                </Badge>
              )}
            </Button>
          )}

          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" data-testid="button-menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <nav className="flex flex-col gap-4 mt-8">
                <Link href="/" className="text-lg font-medium text-foreground hover:text-primary transition-colors" data-testid="link-mobile-beranda">
                  Beranda
                </Link>
                <Link href="/products" className="text-lg font-medium text-foreground hover:text-primary transition-colors" data-testid="link-mobile-produk">
                  Produk
                </Link>
                <Link href="/about" className="text-lg font-medium text-foreground hover:text-primary transition-colors" data-testid="link-mobile-tentang">
                  Tentang Kami
                </Link>
                <Link href="/contact" className="text-lg font-medium text-foreground hover:text-primary transition-colors" data-testid="link-mobile-kontak">
                  Kontak
                </Link>
                <Link href="/dashboard" className="text-lg font-medium text-foreground hover:text-primary transition-colors flex items-center gap-2" data-testid="link-mobile-dashboard">
                  <LayoutDashboard className="h-5 w-5" />
                  Dashboard
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
