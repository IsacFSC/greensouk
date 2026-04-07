import Link from "next/link";
import Image from "next/image";
import AnimatedSection from "@/components/AnimatedSection";
import ProductCard from "@/components/ProductCard";
import WhatsAppStoreButton from "@/components/WhatsAppStoreButton";
import { products, categories } from "@/lib/products";

const featuredProducts = products.filter((p) => p.badge).slice(0, 4);

const features = [
  {
    icon: "🌿",
    title: "Produtos 100% Naturais",
    description:
      "Selecionamos com cuidado cada produto para garantir a mais alta qualidade e procedência.",
  },
  {
    icon: "💰",
    title: "Preço Acessível",
    description:
      "Saúde não precisa custar caro. Oferecemos os melhores preços do mercado natural.",
  },
  {
    icon: "🚚",
    title: "Entrega via WhatsApp",
    description:
      "Faça seu pedido direto pelo WhatsApp com rapidez, comodidade e atendimento personalizado.",
  },
  {
    icon: "⭐",
    title: "Qualidade Garantida",
    description:
      "Mais de 500 produtos cuidadosamente escolhidos por especialistas em alimentação natural.",
  },
];

const stats = [
  { value: "500+", label: "Produtos disponíveis" },
  { value: "2", label: "Lojas em Campo Grande" },
  { value: "10+", label: "Anos de experiência" },
  { value: "5★", label: "Avaliação dos clientes" },
];

export default function HomePage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        {/* Background 1 */}
        <div className="absolute inset-0 z-0 hidden md:block">
          <Image
            src="/assets/granel.png"
            alt="Grãos, castanhas e vitaminas naturais"
            fill
            priority
            sizes="100vw"
            className="object-cover"
            quality={85}
          />
          {/* Overlay lateral: escurece a esquerda onde ficam os textos */}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-black/55 via-black/65 to-black/20" />
          {/* Overlay vertical: escurece topo (navbar) e rodapé do hero */}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/40" />
        </div>

        {/* Background 2 */}
        <div className="absolute inset-0 z-0 md:hidden flex">
          <Image
            src="/assets/fundo-principal.png"
            alt="Grãos, castanhas e vitaminas naturais"
            fill
            priority
            sizes="100vw"
            className="object-cover"
            quality={85}
          />
          {/* Overlay lateral: escurece a esquerda onde ficam os textos */}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-black/55 via-black/65 to-black/20" />
          {/* Overlay vertical: escurece topo (navbar) e rodapé do hero */}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/40" />
        </div>

        {/* Decorative circles */}
        <div className="bg-brand-accent/10 absolute top-20 right-10 h-72 w-72 rounded-full blur-3xl" />
        <div className="absolute right-32 bottom-20 h-48 w-48 rounded-full bg-white/5 blur-2xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 md:pb-30 pb-0 backdrop-blur-xs sm:px-6 lg:rounded-3xl lg:px-8 md:pt-20 md:shadow-xl md:shadow-black/20">
          <div className="max-w-2xl">
            {/* Badge */}
            <div className="animate-fade-in mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-green-300 backdrop-blur-sm">
              <span className="bg-brand-accent animate-pulse-slow h-2 w-2 rounded-full" />
              Mercado Natural em Campo Grande – MS
            </div>

            <h1 className="font-display animate-slide-up mb-6 text-4xl leading-[1.1] font-bold text-white sm:text-5xl lg:text-6xl">
              Natureza que
              <span className="text-brand-accent block">nutre, cura</span>e
              inspira.
            </h1>

            <p
              className="animate-slide-up mb-8 max-w-xl text-lg leading-relaxed text-gray-200"
              style={{ animationDelay: "0.1s" }}
            >
              Do campo à sua mesa — suplementos, chás, grãos, pães integrais e
              temperos selecionados com carinho. Qualidade premium com preços
              acessíveis.
            </p>

            <div
              className="animate-slide-up flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4"
              style={{ animationDelay: "0.2s" }}
            >
              <Link
                href="/catalogo"
                className="btn-primary w-full justify-center md:px-7 px-4 py-2 md:py-3.5 text-base sm:w-auto"
              >
                Ver produtos
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </Link>
              <WhatsAppStoreButton
                label="Fale no WhatsApp"
                className="w-full justify-center md:px-7 px-4 py-2 md:py-3.5 text-base sm:w-auto"
              />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="animate-fade-in absolute bottom-12 md:bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2.5 pt-5 shadow-xl shadow-black/20 backdrop-blur-xs px-70">
          <span className="text-sm font-medium tracking-[0.3em] text-white/30 uppercase">
            Rolar
          </span>
          <div className="flex flex-col items-center -space-y-1.5">
            <svg
              className="animate-chevron-1 text-brand-accent h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
            <svg
              className="animate-chevron-2 text-brand-accent h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
            <svg
              className="animate-chevron-3 text-brand-accent h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="bg-brand-primary py-8 text-white sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
            {stats.map((stat, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <p className="font-display text-brand-accent text-3xl font-bold lg:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-green-200">{stat.label}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="bg-linear-to-br from-emerald-200 via-emerald-500/30 to-emerald-900 py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section header — padrão do hero */}
          <AnimatedSection className="mb-10 text-center sm:mb-14">
            <div className="border-brand-accent/30 bg-brand-light text-brand-primary mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium">
              <span className="bg-brand-accent animate-pulse-slow h-1.5 w-1.5 rounded-full" />
              500+ produtos disponíveis
            </div>
            <h2 className="section-title">Explore nossas categorias</h2>
            <p className="section-subtitle mx-auto">
              Uma seleção cuidadosa de produtos naturais para cada necessidade
              da sua vida saudável.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {categories
              .filter((c) => c.value !== "todos")
              .map((cat, i) => {
                const count = products.filter(
                  (p) => p.category === cat.value,
                ).length;
                return (
                  <AnimatedSection key={cat.value} delay={i * 80}>
                    <Link
                      href={`/catalogo?categoria=${cat.value}`}
                      className="group hover:border-brand-accent/40 relative flex flex-col items-center gap-4 rounded-2xl border border-green-600 bg-green-950 p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-green-500/30"
                    >
                      {/* Emoji container com fundo e scale no hover */}
                      <div className="group-hover:bg-brand-light flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 transition-all duration-300 group-hover:scale-110">
                        <span className="text-3xl">{cat.emoji}</span>
                      </div>

                      <div>
                        <span className="block text-sm leading-tight font-semibold text-white transition-colors group-hover:text-emerald-300">
                          {cat.label}
                        </span>
                        <span className="mt-1 block text-xs text-gray-300">
                          {count} produto{count !== 1 ? "s" : ""}
                        </span>
                      </div>

                      {/* Seta de navegação que aparece no hover */}
                      <svg
                        className="text-brand-accent absolute right-3 bottom-3 h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                    </Link>
                  </AnimatedSection>
                );
              })}
          </div>

          {/* CTA ao final — mesma linguagem visual do hero */}
          <AnimatedSection delay={500} className="mt-10 text-center sm:mt-12">
            <Link
              href="/catalogo"
              className="text-brand-primary hover:text-brand-secondary group inline-flex items-center gap-2 text-sm font-semibold transition-colors"
            >
              Ver todos os produtos
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="relative overflow-hidden bg-gray-950 py-14 sm:py-20 lg:py-24">
        {/* Decorative blurs */}
        <div className="bg-brand-accent/5 pointer-events-none absolute -top-40 left-1/2 h-125 w-125 -translate-x-1/2 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute right-0 bottom-0 h-72 w-72 rounded-full bg-emerald-900/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-8 flex flex-col items-start justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
            <div>
              {/* Badge */}
              <div className="border-brand-accent/30 bg-brand-accent/10 text-brand-accent mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold">
                <span className="animate-pulse-slow bg-brand-accent h-1.5 w-1.5 rounded-full" />
                Mais procurados
              </div>
              <h2 className="section-title text-white">Mais vendidos</h2>
              <p className="section-subtitle text-gray-400">
                Os favoritos dos nossos clientes.
              </p>
            </div>
            <Link
              href="/catalogo"
              className="group text-brand-accent flex shrink-0 items-center gap-1 text-sm font-semibold transition-colors hover:text-emerald-300"
            >
              Ver todos os produtos
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
          </AnimatedSection>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product, i) => (
              <AnimatedSection key={product.id} delay={i * 100}>
                <ProductCard product={product} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="relative overflow-hidden bg-gray-950 py-14 sm:py-20 lg:py-24">
        {/* Glow radial vindo do topo */}
        <div className="bg-brand-accent/8 pointer-events-none absolute inset-x-0 -top-32 mx-auto h-96 w-full max-w-3xl rounded-full blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-emerald-900/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-10 text-center sm:mb-14">
            {/* Badge */}
            <div className="border-brand-accent/30 bg-brand-accent/10 text-brand-accent mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold">
              <span className="animate-pulse-slow bg-brand-accent h-1.5 w-1.5 rounded-full" />
              Nossos diferenciais
            </div>
            <h2 className="section-title text-white">
              Por que escolher a GreenSouk?
            </h2>
            <p className="section-subtitle mx-auto text-gray-400">
              Nossa missão é simples: levar o que a natureza tem de melhor até
              você.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => (
              <AnimatedSection
                key={i}
                delay={i * 100}
                className="group hover:border-brand-accent/35 hover:shadow-brand-accent/10 relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                {/* Linha de acento verde no rodapé do card — aparece no hover */}
                <div className="bg-brand-accent absolute bottom-0 left-0 h-0.5 w-0 rounded-full transition-all duration-500 group-hover:w-full" />

                {/* Container do ícone */}
                <div className="bg-brand-accent/10 group-hover:bg-brand-accent/20 mb-5 flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-300">
                  <span className="text-2xl">{feature.icon}</span>
                </div>

                <h3 className="mb-2 font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-400">
                  {feature.description}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT TEASER ===== */}
      <section className="relative overflow-hidden bg-gray-950 py-14 sm:py-20 lg:py-28">
        {/* Blurs decorativos */}
        <div className="bg-brand-accent/6 pointer-events-none absolute top-0 left-0 h-96 w-96 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute right-0 bottom-0 h-72 w-72 rounded-full bg-emerald-900/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <AnimatedSection direction="left" className="relative">
              <div className="relative h-80 overflow-hidden rounded-3xl shadow-xl ring-1 ring-white/10 lg:h-125">
                <Image
                  src="/assets/fundo-principal.png"
                  alt="Equipe GreenSouk cuidando dos produtos"
                  fill
                  className="object-cover"
                />
                {/* Overlay sutil para dar profundidade */}
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
              </div>
              {/* Floating card — dark */}
              <div className="absolute -right-5 -bottom-5 hidden max-w-xs rounded-2xl border border-white/10 bg-gray-900 p-5 shadow-2xl shadow-black/40 sm:block">
                <p className="font-display text-brand-accent text-3xl font-bold">
                  10+
                </p>
                <p className="text-sm font-medium text-gray-400">
                  anos levando saúde e bem-estar para Campo Grande
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              {/* Badge */}
              <div className="border-brand-accent/30 bg-brand-accent/10 text-brand-accent mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold">
                <span className="animate-pulse-slow bg-brand-accent h-1.5 w-1.5 rounded-full" />
                Nossa história
              </div>
              <h2 className="section-title mb-5 text-white">
                Nascemos da paixão pela vida saudável
              </h2>
              <p className="mb-4 leading-relaxed text-gray-400">
                A GreenSouk surgiu do desejo de democratizar o acesso a produtos
                naturais de qualidade em Campo Grande. Acreditamos que cuidar da
                saúde deve ser acessível para todos — não um privilégio de
                poucos.
              </p>
              <p className="mb-8 leading-relaxed text-gray-400">
                Com mais de uma década de experiência, selecionamos cada produto
                com criteriosidade, priorizando procedência, qualidade e sabor.
                Do suplemento ao tempero, tudo com a atenção e o carinho que
                você merece.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/sobre" className="btn-primary">
                  Conheça nossa história
                </Link>
                <Link
                  href="/catalogo"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:border-white/25 hover:bg-white/12"
                >
                  Ver produtos
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== CTA WHATSAPP ===== */}
      <section className="bg-brand-primary relative overflow-hidden py-14 sm:py-20">
        {/* Background pattern */}
        <div className="bg-hero-pattern absolute inset-0 opacity-5" />
        <div className="bg-brand-accent/10 absolute top-0 right-0 h-96 w-96 rounded-full blur-3xl" />
        <div className="bg-brand-dark/20 absolute bottom-0 left-0 h-64 w-64 rounded-full blur-2xl" />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <AnimatedSection>
            <span className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-green-200">
              <span className="text-base">💬</span> Atendimento via WhatsApp
            </span>
            <h2 className="font-display mb-5 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Pronto para começar sua jornada natural?
            </h2>
            <p className="mx-auto mb-10 max-w-xl text-lg text-green-200">
              Fale com nossos especialistas, tire dúvidas e monte o pedido ideal
              para você — tudo pela comodidade do WhatsApp.
            </p>
            <WhatsAppStoreButton
              label="Falar com a GreenSouk agora"
              className="px-8 py-4 text-base shadow-xl shadow-black/20"
            />
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
