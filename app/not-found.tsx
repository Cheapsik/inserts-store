import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
      <h2 className="text-xl font-bold">404 – Nie znaleziono</h2>
      <Link
        href="/"
        className="rounded-lg bg-primary px-4 py-2 font-medium text-background-dark"
      >
        Strona główna
      </Link>
    </div>
  );
}
