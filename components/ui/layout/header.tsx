'use client';

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <Link href="/" className="text-xl font-bold">
          LAVI<span className="text-primary">Store</span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link href="/products">Products</Link>
          <Link href="/cart">
            <Button size="icon" variant="outline">
              <ShoppingCart />
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
