"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ProductDetail } from "@/lib/types";
import {
  Breadcrumbs,
  Button,
  DownloadLink,
  Icon,
  ProductGallery,
  RatingSummary,
  ReviewCard,
  SpecCard,
  StarRating,
  Tabs,
  Tag,
} from "@/components/shared";

type ProductDetailViewProps = { product: ProductDetail };

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Inventory", href: "/products" },
    { label: `${product.name} ${product.subtitle ?? ""}`.trim() },
  ];

  const tabs = [
    {
      id: "archive",
      label: "Archive Log",
      content: (
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="space-y-6 font-light leading-7 text-gray-300 lg:col-span-2">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {product.longDescription}
            </motion.p>
            <motion.h4
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 flex items-center gap-2 font-bold uppercase tracking-wide text-white"
            >
              <Icon name="diamond" className="text-primary" />
              Treasury Features
            </motion.h4>
            <ul className="list-none space-y-3 pl-1">
              {product.features?.map((feature, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-terracotta" />
                  <span>{feature}</span>
                </motion.li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-1">
            <div className="rounded-lg border border-border-stone bg-surface-dark p-6">
              <h4 className="mb-4 font-bold uppercase tracking-wide text-white">
                Digital Grimoires
              </h4>
              {product.downloads?.map((d) => (
                <DownloadLink
                  key={d.title}
                  icon={d.icon}
                  title={d.title}
                  subtitle={d.subtitle}
                  href={d.href}
                />
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "assembly",
      label: "Assembly Spell",
      content: (
        <p className="font-light text-gray-300">
          Assembly instructions and tips will appear here.
        </p>
      ),
    },
    {
      id: "reviews",
      label: "Scribe Reviews",
      content: (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {product.ratingBreakdown && product.reviewCount !== undefined && (
            <RatingSummary
              value={product.rating ?? 0}
              count={product.reviewCount}
              countLabel="scrolls"
              breakdown={product.ratingBreakdown}
            />
          )}
          <div className="flex flex-col gap-4">
            {product.reviews?.map((review, i) => (
              <ReviewCard
                key={i}
                author={review.author}
                badge={review.badge}
                initials={review.initials}
                rating={review.rating}
                text={review.text}
                date={review.date}
              />
            ))}
          </div>
        </div>
      ),
    },
  ];

  return (
    <main className="layout-container flex flex-col items-center px-4 py-8 md:px-10 lg:px-20">
      <div className="flex w-full max-w-[1280px] flex-col gap-8">
        <Breadcrumbs items={breadcrumbs} />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7"
          >
            <ProductGallery
              images={product.images ?? []}
              edition={product.edition}
              mainAlt={`${product.name} – main view`}
            />
          </motion.div>

          {/* Details */}
          <div className="flex flex-col lg:col-span-5">
            <div className="mb-6 border-b border-border-stone pb-6">
              <div className="mb-2 flex items-start justify-between">
                <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl">
                  {product.name.toUpperCase()}
                  {product.subtitle && (
                    <>
                      <br />
                      <span className="text-2xl font-light text-text-muted">
                        {product.subtitle.toUpperCase()}
                      </span>
                    </>
                  )}
                </h1>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-full p-2 text-terracotta transition-colors hover:bg-white/5 hover:text-white"
                  aria-label="Add to wishlist"
                >
                  <Icon name="favorite" />
                </motion.button>
              </div>
              <div className="mt-4 flex items-center gap-4">
                <StarRating value={product.rating ?? 0} size={18} />
                <Link
                  href="#reviews"
                  className="cursor-pointer font-mono text-sm tracking-wide text-text-muted underline decoration-border-stone underline-offset-4 transition-colors hover:text-white"
                >
                  {product.reviewCount} SCROLLS
                </Link>
              </div>
            </div>

            <div className="mb-8 flex flex-col gap-6">
              <div className="flex items-end gap-3">
                <h2 className="font-display text-4xl font-bold tracking-tight text-primary text-glow">
                  {product.price} <span className="ml-1 text-2xl">{product.currency}</span>
                </h2>
                {product.priceOriginal != null && (
                  <span className="mb-1.5 text-lg text-text-muted line-through">
                    {product.priceOriginal} {product.currency}
                  </span>
                )}
              </div>
              <p className="text-lg font-light leading-relaxed text-gray-300">
                {product.description}
              </p>
              <div className="pt-2">
                <Button glow className="w-full">
                  <Icon name="auto_fix_high" />
                  Order Artifact
                </Button>
              </div>
              {product.shippingNote && (
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-terracotta">
                  <Icon name="local_shipping" size={14} />
                  <span>{product.shippingNote}</span>
                </div>
              )}
            </div>

            {/* Specs */}
            <div className="mb-8 grid grid-cols-2 gap-3">
              {product.specs?.map((spec, i) => (
                <SpecCard
                  key={spec.label}
                  icon={spec.icon}
                  label={spec.label}
                  value={spec.value}
                />
              ))}
            </div>

            {/* Compatible */}
            {product.compatibleWith && product.compatibleWith.length > 0 && (
              <div>
                <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-text-muted">
                  Compatible Relics
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.compatibleWith.map((label) => (
                    <Tag key={label}>{label}</Tag>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Tabs */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 w-full"
        >
          <Tabs tabs={tabs} defaultTab="archive" />
        </motion.section>

        {/* Reviews block (visible section) */}
        {product.reviews && product.reviews.length > 0 && (
          <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 border-t border-border-stone pt-10"
          >
            <h3 className="font-display mb-8 text-2xl font-bold uppercase tracking-tight text-white">
              Scribe Reviews
            </h3>
            <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
              {product.ratingBreakdown && (
                <RatingSummary
                  value={product.rating ?? 0}
                  count={product.reviewCount ?? 0}
                  countLabel="scrolls"
                  breakdown={product.ratingBreakdown}
                />
              )}
              <div className="flex flex-col gap-4">
                {product.reviews.map((review, i) => (
                  <ReviewCard
                    key={i}
                    author={review.author}
                    badge={review.badge}
                    initials={review.initials}
                    rating={review.rating}
                    text={review.text}
                    date={review.date}
                  />
                ))}
              </div>
            </div>
          </motion.section>
        )}
      </div>
    </main>
  );
}
