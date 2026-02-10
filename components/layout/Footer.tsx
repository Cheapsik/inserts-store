/**
 * Stopka sklepu – placeholder.
 * Treść z mocków – później.
 */
export function Footer() {
  return (
    <footer className="mt-auto border-t border-border-stone bg-[#110e0a] py-12 px-10">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-6 md:flex-row">
        <span className="font-bold">Insert Store</span>
        <p className="text-xs text-text-muted/50">
          © {new Date().getFullYear()} Insert Store.
        </p>
      </div>
    </footer>
  );
}
