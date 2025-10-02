import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";
import { formatPrice, type Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onProductClick?: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart, onProductClick }: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate transition-all cursor-pointer group" data-testid={`card-product-${product.id}`}>
      <div
        onClick={() => onProductClick?.(product)}
        className="aspect-square overflow-hidden bg-muted"
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
          data-testid={`img-product-${product.id}`}
        />
      </div>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-serif text-lg font-semibold text-card-foreground line-clamp-2" data-testid={`text-product-name-${product.id}`}>
            {product.name}
          </h3>
          <Badge variant="secondary" className="shrink-0" data-testid={`badge-category-${product.id}`}>
            {product.category}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3" data-testid={`text-description-${product.id}`}>
          {product.description}
        </p>
        <div className="flex items-baseline gap-2 mb-1">
          <span className="font-mono text-2xl font-semibold text-primary" data-testid={`text-price-${product.id}`}>
            {formatPrice(product.price)}
          </span>
          <span className="text-sm text-muted-foreground">/{product.weight}</span>
        </div>
        {product.roastLevel && (
          <p className="text-xs text-muted-foreground">
            Roast: {product.roastLevel}
          </p>
        )}
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full"
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart?.(product);
          }}
          data-testid={`button-add-to-cart-${product.id}`}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          Tambah ke Keranjang
        </Button>
      </CardFooter>
    </Card>
  );
}
