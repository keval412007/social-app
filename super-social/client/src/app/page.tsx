
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-6xl font-bold">Super Social Universe</h1>
      <p className="mt-4 text-2xl">The one app for everything.</p>
      <div className="mt-10 flex gap-4">
        <Link href="/login" className="rounded-md bg-blue-600 px-6 py-3 text-white">
          Login
        </Link>
        <Link href="/register" className="rounded-md border border-gray-300 px-6 py-3">
          Register
        </Link>
      </div>
    </main>
  );
}
