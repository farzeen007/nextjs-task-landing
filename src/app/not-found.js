import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-gray-500 mb-6">
        Oops! The page you’re looking for doesn’t exist.
      </p>

      <Link
        href="/"
        className="px-5 py-2 rounded-md bg-black text-white hover:opacity-90 transition"
      >
        Go back home
      </Link>
    </div>
  );
}
