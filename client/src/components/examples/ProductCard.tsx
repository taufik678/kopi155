import { ProductCard } from '../ProductCard';
import { ThemeProvider } from '../ThemeProvider';
import { mockProducts } from '@/lib/products';

export default function ProductCardExample() {
  return (
    <ThemeProvider>
      <div className="p-8 max-w-sm">
        <ProductCard
          product={mockProducts[0]}
          onAddToCart={(product) => console.log('Add to cart:', product.name)}
          onProductClick={(product) => console.log('Product clicked:', product.name)}
        />
      </div>
    </ThemeProvider>
  );
}
