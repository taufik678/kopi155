import { useState } from 'react';
import { CartDrawer, CartItemType } from '../CartDrawer';
import { ThemeProvider } from '../ThemeProvider';
import { mockProducts } from '@/lib/products';
import { Button } from '@/components/ui/button';

export default function CartDrawerExample() {
  const [open, setOpen] = useState(true);
  const [items, setItems] = useState<CartItemType[]>([
    { product: mockProducts[0], quantity: 2 },
    { product: mockProducts[1], quantity: 1 },
  ]);

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setItems(items.map(item => 
      item.product.id === productId ? { ...item, quantity } : item
    ));
  };

  const handleRemoveItem = (productId: string) => {
    setItems(items.filter(item => item.product.id !== productId));
  };

  return (
    <ThemeProvider>
      <div className="p-8">
        <Button onClick={() => setOpen(true)}>Open Cart</Button>
        <CartDrawer
          open={open}
          onOpenChange={setOpen}
          items={items}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={() => console.log('Checkout clicked')}
        />
      </div>
    </ThemeProvider>
  );
}
