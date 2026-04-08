"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import ProductCard from "@/components/ProductCard";
import AnimatedSection from "@/components/AnimatedSection";
import { products, categories, Category } from "@/lib/products";
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from "@/lib/whatsapp";

function CatalogContent() {
  const searchParams = useSearchParams();
  const initialCategory =
    (searchParams.get("categoria") as Category) || "todos";
  const [activeCategory, setActiveCategory] = useState<Category | "todos">(
    initialCategory,
  );
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory =
        activeCategory === "todos" || p.category === activeCategory;
      const matchesSearch =
        search === "" ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      {/* Header */}
      <div className="mb-8 sm:mb-10">
        <h1 className="section-title text-white">Catálogo de Produtos</h1>
        <p className="section-subtitle text-gray-400">
          {filtered.length} produto{filtered.length !== 1 ? "s" : ""} encontrado
          {filtered.length !== 1 ? "s" : ""}. Selecione uma categoria ou
          pesquise abaixo.
        </p>
      </div>

      {/* Search + Filters */}
      <div className="mb-6 space-y-3 sm:mb-8">
        {/* Search bar + dropdown mobile lado a lado */}
        <div className="block gap-2">
          <div className="relative flex-1">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
              <svg
                className="h-4 w-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="search"
              placeholder="Buscar produto..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="focus:ring-brand-accent w-full mb-2 rounded-xl border border-white/15 bg-white/5 py-2.5 pr-4 pl-10 text-sm text-white transition-shadow placeholder:text-gray-500 focus:border-transparent focus:ring-2 focus:outline-none"
            />
          </div>

          {/* Dropdown de categoria — só no mobile */}
          <div className="sm:hidden">
            <select
              value={activeCategory}
              onChange={(e) =>
                setActiveCategory(e.target.value as Category | "todos")
              }
              className="h-full w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white focus:border-transparent focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              {categories.map((cat) => (
                <option
                  key={cat.value}
                  value={cat.value}
                  className="bg-gray-900 text-white"
                >
                  {cat.emoji} {cat.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Pill filters — só no sm+ */}
        <div className="hidden flex-wrap gap-2 sm:flex">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                activeCategory === cat.value
                  ? "bg-brand-primary border-brand-primary text-white shadow-md shadow-green-900/20"
                  : "hover:border-brand-accent/50 hover:text-brand-accent border-white/10 bg-white/5 text-gray-400"
              }`}
            >
              <span>{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product, i) => (
            <AnimatedSection
              key={product.id}
              delay={Math.min(i * 60, 400)}
              className="h-full"
            >
              <ProductCard product={product} />
            </AnimatedSection>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <span className="mb-4 block text-5xl">🔍</span>
          <p className="mb-2 text-lg font-medium text-gray-400">
            Nenhum produto encontrado
          </p>
          <p className="text-sm text-gray-500">
            Tente outro termo ou categoria.
          </p>
          <button
            onClick={() => {
              setSearch("");
              setActiveCategory("todos");
            }}
            className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:border-white/25 hover:bg-white/12"
          >
            Limpar filtros
          </button>
        </div>
      )}

      {/* WhatsApp CTA */}
      <div className="bg-brand-primary relative mt-12 overflow-hidden rounded-3xl p-6 text-center text-white sm:mt-16 sm:p-12">
        <div className="bg-hero-pattern absolute inset-0 opacity-5" />
        <div className="relative z-10">
          <p className="mb-3 text-sm font-semibold tracking-wide text-green-200 uppercase">
            Não achou o que procurava?
          </p>
          <h3 className="font-display mb-3 text-2xl font-bold sm:text-3xl">
            Fale com a gente pelo WhatsApp
          </h3>
          <p className="mx-auto mb-8 max-w-md text-sm text-green-200">
            Nossa equipe pode te ajudar a encontrar o produto certo ou verificar
            disponibilidade de estoque.
          </p>
          <a
            href={buildWhatsAppUrl(
              WHATSAPP_NUMBER,
              "Olá! Estou no catálogo e preciso de ajuda para encontrar um produto.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp inline-flex"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zm-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884zm8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Falar com especialista
          </a>
        </div>
      </div>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <div className="min-h-screen bg-gray-950 pt-20 lg:pt-24">
      <Suspense
        fallback={
          <div className="flex min-h-[60vh] items-center justify-center">
            <div className="text-center">
              <div className="border-brand-accent mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-t-transparent" />
              <p className="text-sm text-gray-400">Carregando produtos...</p>
            </div>
          </div>
        }
      >
        <CatalogContent />
      </Suspense>
    </div>
  );
}
