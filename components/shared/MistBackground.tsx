"use client";

/**
 * Dekoracyjne rozmyte „mgły” w tle (np. na stronie głównej).
 * Fixed, pointer-events-none, nie blokuje interakcji.
 */
export function MistBackground() {
  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
      aria-hidden
    >
      <div className="mist-blob top-[-100px] left-[-100px] h-[600px] w-[600px] bg-blue-900" />
      <div className="mist-blob bottom-[-100px] right-[-100px] h-[500px] w-[500px] bg-primary opacity-10" />
      <div className="mist-blob left-[30%] top-[40%] h-[400px] w-[400px] bg-indigo-900" />
    </div>
  );
}
