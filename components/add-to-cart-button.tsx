"use client";

import { useState } from "react";
import { useCart } from "./cart-provider";
import { Product } from "@/lib/products";

export function AddToCartButton({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  function handleAddToCart() {
    if (!selectedSize) return;
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      size: selectedSize,
      image: product.image,
      slug: product.slug,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-medium text-gray-900">Size</h3>
        <div className="mt-2 flex gap-2">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`px-4 py-2 text-sm font-medium rounded-md border transition-colors cursor-pointer ${
                selectedSize === size
                  ? "border-black bg-black text-white"
                  : "border-gray-300 text-gray-700 hover:border-gray-400"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>
      <button
        onClick={handleAddToCart}
        disabled={!selectedSize}
        className={`w-full py-3 px-8 rounded-md text-sm font-medium transition-colors cursor-pointer ${
          !selectedSize
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : added
            ? "bg-green-600 text-white"
            : "bg-black text-white hover:bg-gray-800"
        }`}
      >
        {!selectedSize ? "Select a size" : added ? "Added to cart!" : "Add to cart"}
      </button>
    </div>
  );
}
