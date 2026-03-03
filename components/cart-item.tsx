"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart, CartItem as CartItemType } from "./cart-provider";
import { formatPrice } from "@/lib/products";

export function CartItem({ item }: { item: CartItemType }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex gap-4 py-6 border-b border-gray-200">
      <Link href={`/products/${item.slug}`} className="shrink-0">
        <div className="h-24 w-24 overflow-hidden rounded-md bg-gray-100">
          <Image
            src={item.image}
            alt={item.name}
            width={96}
            height={96}
            className="h-full w-full object-cover"
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col justify-between">
        <div className="flex justify-between">
          <div>
            <h3 className="text-sm font-medium text-gray-900">
              <Link href={`/products/${item.slug}`}>{item.name}</Link>
            </h3>
            <p className="mt-1 text-sm text-gray-500">Size: {item.size}</p>
          </div>
          <p className="text-sm font-medium text-gray-900">
            {formatPrice(item.price * item.quantity)}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              -
            </button>
            <span className="w-8 text-center text-sm">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              +
            </button>
          </div>
          <button
            onClick={() => removeItem(item.productId, item.size)}
            className="text-sm text-gray-500 hover:text-red-600 transition-colors cursor-pointer"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
