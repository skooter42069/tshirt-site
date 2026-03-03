import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24 text-center">
      <div className="mx-auto max-w-md">
        <div className="text-5xl">&#10003;</div>
        <h1 className="mt-4 text-2xl font-bold text-gray-900">Thank you for your order!</h1>
        <p className="mt-4 text-gray-600">
          Your payment was successful. We&apos;ll send you a confirmation email with your order
          details shortly.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-md bg-black px-6 py-3 text-sm font-medium text-white hover:bg-gray-800 transition-colors"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
