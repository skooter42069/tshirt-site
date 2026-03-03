"use client";

import Link from "next/link";
import { useCart } from "./cart-provider";

export function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-gray-900">
          My Store
        </Link>
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            Shop
          </Link>
          <Link
            href="/cart"
            className="relative text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            Cart
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-4 flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs text-white">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
}
