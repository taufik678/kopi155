import { ProductGrid } from '../ProductGrid';
import { ThemeProvider } from '../ThemeProvider';
import { mockProducts } from '@/lib/products';

export default function ProductGridExample() {
  return (
    <ThemeProvider>
      <ProductGrid
        products={mockProducts}
        onAddToCart={(product) => console.log('Add to cart:', product.name)}
        onProductClick={(product) => console.log('Product clicked:', product.name)}
      />
    </ThemeProvider>
  );
}
