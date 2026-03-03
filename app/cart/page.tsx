"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { CartItem } from "@/components/cart-item";
import { formatPrice } from "@/lib/products";

export default function CartPage() {
  const { items, totalPrice, clearCart } = useCart();

  async function handleCheckout() {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    });
    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-24 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Your cart is empty</h1>
        <p className="mt-4 text-gray-600">Add some items to get started.</p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-md bg-black px-6 py-3 text-sm font-medium text-white hover:bg-gray-800 transition-colors"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
        <button
          onClick={clearCart}
          className="text-sm text-gray-500 hover:text-red-600 transition-colors cursor-pointer"
        >
          Clear cart
        </button>
      </div>

      <div className="mt-8">
        {items.map((item) => (
          <CartItem key={`${item.productId}-${item.size}`} item={item} />
        ))}
      </div>

      <div className="mt-8 border-t border-gray-200 pt-8">
        <div className="flex justify-between text-base font-medium text-gray-900">
          <p>Subtotal</p>
          <p>{formatPrice(totalPrice)}</p>
        </div>
        <p className="mt-1 text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
        <button
          onClick={handleCheckout}
          className="mt-6 w-full rounded-md bg-black py-3 px-8 text-sm font-medium text-white hover:bg-gray-800 transition-colors cursor-pointer"
        >
          Checkout
        </button>
        <div className="mt-4 text-center">
          <Link href="/" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
