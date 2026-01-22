'use client';
import { products } from '@/data/products';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useParams } from 'next/navigation';

export default function ProductPage() {
  const params = useParams();
  const product = products.find((p) => p.id === params.id);

  if (!product) return <div>Product not found</div>;

  return (
    <div className="container mx-auto py-10 grid md:grid-cols-2 gap-10">
      <div className="relative w-full max-w-md h-96">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover rounded"
        />
      </div>

      <div>
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p className="text-muted-foreground mt-2">{product.description}</p>
        <p className="text-xl font-semibold mt-4">
          Rs. {product.price.toLocaleString()}
        </p>

        <Button className="mt-6">Add to Cart</Button>
      </div>
    </div>
  );
}
