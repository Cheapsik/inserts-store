import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

/**
 * Strona pojedynczego produktu – szkielet.
 * Dane i UI z mocków – później.
 */
export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  if (!slug) notFound();

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-8 md:px-10 lg:px-20">
      <p className="text-text-muted">
        Produkt: <span className="text-white font-medium">{slug}</span> – treść
        po dodaniu mocków.
      </p>
    </main>
  );
}
