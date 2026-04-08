"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { Product } from "@/lib/products";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";

function parsePrice(priceStr: string): number | null {
  const match = priceStr.replace(/\s/g, "").match(/R\$(\d+),(\d{2})/);
  if (!match) return null;
  return parseFloat(`${match[1]}.${match[2]}`);
}

function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const whatsappUrl = buildProductWhatsAppUrl(product.name, product.price);
  const [expanded, setExpanded] = useState(false);
  const [isClamped, setIsClamped] = useState(false);
  const descRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = descRef.current;
    if (el) setIsClamped(el.scrollHeight > el.clientHeight);
  }, []);

  const isGranel = product.category === "granel";
  const price100g = isGranel ? parsePrice(product.price) : null;
  const priceKg = price100g !== null ? formatBRL(price100g * 10) : null;

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:rounded-2xl">
      {/* Image */}
      <div className="relative h-36 shrink-0 overflow-hidden bg-gray-50 sm:h-52">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="bg-brand-primary absolute top-2 left-2 rounded-full px-2 py-0.5 text-[10px] font-semibold text-white shadow-md sm:top-3 sm:left-3 sm:px-2.5 sm:py-1 sm:text-xs">
            {product.badge}
          </span>
        )}
        <div className="text-brand-primary absolute right-2 bottom-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-medium shadow-sm backdrop-blur-sm sm:right-3 sm:bottom-3 sm:px-2.5 sm:py-1 sm:text-xs">
          {product.unit}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <h3 className="mb-1 line-clamp-2 text-xs leading-tight font-semibold text-gray-900 sm:text-base">
          {product.name}
        </h3>

        {/* Description — oculta no mobile, visível no sm+ */}
        <div className="mb-2 hidden sm:mb-4 sm:block">
          <p
            ref={descRef}
            className={`text-sm leading-relaxed text-gray-500 transition-all duration-300 ${
              expanded ? "" : "line-clamp-2"
            }`}
          >
            {product.description}
          </p>
          {isClamped && (
            <button
              onClick={() => setExpanded((v) => !v)}
              className="animate-fade-in mt-1.5 text-xs font-semibold text-emerald-600 transition-colors hover:text-emerald-800"
            >
              {expanded ? "ver menos ↑" : "ver mais ↓"}
            </button>
          )}
        </div>

        {/* Price + Button empurrados para o fundo */}
        <div className="mt-auto flex items-end justify-between gap-1.5 sm:gap-3">
          <div className="min-w-0">
            {isGranel && price100g !== null ? (
              <div className="flex flex-col">
                <p className="text-brand-primary truncate text-sm leading-tight font-bold sm:text-xl">
                  {formatBRL(price100g)}
                  <span className="ml-0.5 text-[10px] font-normal text-gray-400 sm:ml-1 sm:text-xs">
                    /100g
                  </span>
                </p>
                <p className="text-[10px] font-medium text-gray-400 sm:text-sm">
                  {priceKg}
                  <span className="ml-0.5 sm:ml-1">/kg</span>
                </p>
              </div>
            ) : (
              <div>
                <span className="hidden text-xs font-medium text-gray-400 sm:block">
                  a partir de
                </span>
                <p className="text-brand-primary truncate text-sm leading-tight font-bold sm:text-xl">
                  {product.price}
                </p>
              </div>
            )}
          </div>

          {/* Mobile: só ícone; Desktop: texto + ícone */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Comprar pelo WhatsApp"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#25D366] p-2 text-white transition-all duration-200 hover:bg-[#1dba57] hover:shadow-md hover:shadow-green-500/30 active:scale-95 sm:rounded-xl sm:px-4 sm:py-2.5"
          >
            <svg
              className="h-4 w-4 shrink-0"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zm-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884zm8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            <span className="hidden text-sm font-semibold sm:inline">
              Comprar
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
