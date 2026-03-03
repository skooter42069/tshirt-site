export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number; // in cents
  description: string;
  image: string;
  sizes: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "Classic Cotton Tee",
    slug: "classic-cotton-tee",
    price: 2999,
    description:
      "A timeless classic made from 100% organic cotton. Soft, breathable, and built to last. Perfect for everyday wear.",
    image: "/products/tshirt-1.svg",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "2",
    name: "Urban Graphic Tee",
    slug: "urban-graphic-tee",
    price: 3499,
    description:
      "Stand out with this bold graphic tee. Features a unique street-art inspired design printed with eco-friendly inks.",
    image: "/products/tshirt-2.svg",
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  {
    id: "3",
    name: "Premium Vintage Tee",
    slug: "premium-vintage-tee",
    price: 3999,
    description:
      "Washed for a perfectly broken-in feel from day one. This premium heavyweight tee has a relaxed fit and vintage aesthetic.",
    image: "/products/tshirt-3.svg",
    sizes: ["M", "L", "XL"],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
