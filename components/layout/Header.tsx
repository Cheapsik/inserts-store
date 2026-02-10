import Link from "next/link";

/**
 * Nagłówek sklepu – placeholder pod nawigację, wyszukiwarkę, koszyk.
 * Treść z mocków – później.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border-stone bg-background-dark/95 px-6 py-3 backdrop-blur-sm lg:px-10">
      <div className="flex items-center justify-between">
        <Link href="/" className="font-bold">
          Insert Store
        </Link>
        <nav className="flex gap-6 text-sm text-text-muted">
          <Link href="/" className="hover:text-primary">
            Strona główna
          </Link>
          <Link href="/products" className="hover:text-primary">
            Produkty
          </Link>
        </nav>
      </div>
    </header>
  );
}
