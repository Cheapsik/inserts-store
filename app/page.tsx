"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CategoryLink,
  FeatureCard,
  Icon,
  MistBackground,
  NewsletterSection,
  ProductCard,
} from "@/components/shared";
import {
  featuredProducts,
  heroImageUrl,
  homeCategories,
  homeFeatures,
} from "@/lib/mocks/home";

export default function HomePage() {
  return (
    <>
      <MistBackground />
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-4 sm:px-8 lg:px-12">
        {/* Hero */}
        <section className="relative flex flex-col items-center py-16 text-center lg:py-24">
          <div className="z-10 max-w-3xl space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary backdrop-blur-md"
            >
              <Icon name="stars" size={18} />
              <span>New Collection Arrived</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-5xl font-bold leading-tight tracking-tight text-white drop-shadow-2xl md:text-7xl"
            >
              Elevate Your <span className="italic text-primary">Tabletop</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mx-auto max-w-xl text-lg text-white/70 md:text-xl"
            >
              Handcrafted inserts for the discerning adventurer. Organize your
              hoard with precision, elegance, and a touch of magic.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="mt-8 flex flex-col justify-center gap-4 sm:flex-row"
            >
              <Link
                href="/products"
                className="inline-flex transform items-center justify-center gap-2 rounded-lg bg-primary px-8 py-3 text-lg font-bold text-background-dark shadow-[0_0_20px_rgba(244,175,37,0.3)] transition-all hover:scale-105 hover:bg-primary/90"
              >
                Explore the Hoard
                <Icon name="arrow_forward" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-8 py-3 text-lg font-bold text-white backdrop-blur-md transition-all hover:border-white/50 hover:bg-white/10"
              >
                View Lookbook
              </Link>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="group relative mt-16 w-full max-w-5xl overflow-hidden rounded-xl border border-white/10 shadow-2xl aspect-video"
          >
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-background-dark via-transparent to-transparent" />
            <Image
              src={heroImageUrl}
              alt="A moody, dark wooden table set with glowing magical artifacts, coins, and maps in low light"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 1280px"
              priority
            />
          </motion.div>
        </section>

        {/* Categories */}
        <section className="py-12">
          <h3 className="mb-8 border-l-4 border-primary px-2 pl-4 text-2xl font-bold text-white">
            Browse by Artifact
          </h3>
          <div className="flex flex-wrap gap-4">
            {homeCategories.map((cat) => (
              <CategoryLink
                key={cat.label}
                icon={cat.icon}
                label={cat.label}
                href={cat.href}
              />
            ))}
          </div>
        </section>

        {/* Product Grid */}
        <section className="py-12">
          <div className="mb-8 flex items-end justify-between border-b border-white/5 pb-4">
            <div>
              <h3 className="text-3xl font-bold text-white">The Collection</h3>
              <p className="mt-2 text-white/60">
                Treasures forged for the ultimate gaming experience.
              </p>
            </div>
            <Link
              href="/products"
              className="group flex items-center gap-1 font-medium text-primary transition-colors hover:text-white"
            >
              View All
              <Icon
                name="arrow_forward"
                className="text-sm transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="border-t border-white/5 py-20">
          <div className="grid gap-8 md:grid-cols-3">
            {homeFeatures.map((feature) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </section>

        {/* Newsletter */}
        <NewsletterSection />
      </div>
    </>
  );
}
