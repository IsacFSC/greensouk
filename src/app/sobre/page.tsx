import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Sobre a GreenSouk",
  description:
    "Conheça a história da GreenSouk — um mercado natural nascido em Campo Grande com a missão de democratizar o acesso a produtos naturais de qualidade.",
};

const values = [
  {
    icon: "🌱",
    title: "Naturalidade",
    description:
      "Prezamos por produtos que respeitam a natureza e mantêm a pureza dos ingredientes, sem aditivos desnecessários.",
  },
  {
    icon: "🤝",
    title: "Confiança",
    description:
      "Cada produto passa por uma curadoria rigorosa. Você pode confiar que o que vendemos, nós mesmos consumimos.",
  },
  {
    icon: "💛",
    title: "Acessibilidade",
    description:
      "Acreditamos que saúde é um direito de todos. Por isso praticamos preços justos sem abrir mão da qualidade.",
  },
  {
    icon: "🌍",
    title: "Sustentabilidade",
    description:
      "Valorizamos fornecedores que respeitam o meio ambiente e adotamos práticas de embalagem responsável.",
  },
];

const team = [
  {
    name: "Família GreenSouk",
    role: "Fundadores",
    description:
      "Tudo começou com a família que, apaixonada pelo estilo de vida saudável, decidiu abrir as portas para compartilhar esse amor com Campo Grande.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=400&fit=crop&q=80",
  },
];

export default function AboutPage() {
  return (
    <div className="overflow-x-hidden bg-teal-950 pt-20">
      {/* ===== HERO ===== */}
      <section className="bg-brand-primary relative overflow-hidden py-14 sm:py-20 lg:py-28">
        <div className="bg-hero-pattern absolute inset-0 opacity-5" />
        <div className="bg-brand-accent/10 absolute top-0 right-0 h-48 w-48 rounded-full border-4 border-red-600 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <AnimatedSection>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-green-200">
              🌿 Nossa história
            </span>
            <h1 className="font-display mb-6 text-4xl leading-tight font-bold text-white sm:text-5xl lg:text-6xl">
              Sobre a GreenSouk
            </h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-green-200">
              Um mercado natural nascido em Campo Grande com um propósito:
              aproximar as pessoas da natureza e de uma vida mais saudável e
              consciente.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== STORY ===== */}
      <section className="overflow-hidden bg-gray-950 py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 grid items-center gap-8 sm:mb-24 sm:gap-12 lg:grid-cols-2 lg:gap-20">
            <AnimatedSection direction="left">
              <span className="text-brand-accent mb-4 block text-xs font-semibold tracking-widest uppercase">
                Como tudo começou
              </span>
              <h2 className="section-title mb-6 text-white">
                Uma paixão que virou propósito
              </h2>
              <div className="space-y-4 leading-relaxed text-gray-400">
                <p>
                  A GreenSouk nasceu de um sonho simples, mas poderoso: tornar
                  os produtos naturais acessíveis para todas as pessoas em Campo
                  Grande. O que começou como um pequeno projeto familiar
                  rapidamente ganhou o coração da cidade.
                </p>
                <p>
                  Com mais de uma década no setor, construímos uma curadoria
                  especial de produtos — de suplementos e vitaminas a chás
                  artesanais, grãos orgânicos, pães integrais e temperos
                  exóticos. Cada item em nossas prateleiras passou por um
                  critério rigoroso de qualidade e procedência.
                </p>
                <p>
                  Hoje, com duas lojas físicas em Campo Grande, continuamos
                  crescendo movidos pelo mesmo propósito inicial: ser a ponte
                  entre você e o melhor que a natureza tem a oferecer.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" className="relative">
              <div className="relative h-80 overflow-hidden rounded-3xl shadow-2xl lg:h-115">
                <Image
                  src="/assets/dispenser.jpg"
                  alt="Vitaminas e suplementos naturais GreenSouk"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -top-6 -left-6 hidden max-w-40 rounded-2xl border border-white/10 bg-gray-900 p-5 shadow-lg sm:block">
                <p className="font-display text-brand-accent text-3xl font-bold">
                  10+
                </p>
                <p className="mt-1 text-xs leading-tight font-medium text-gray-400">
                  anos no mercado natural
                </p>
              </div>
            </AnimatedSection>
          </div>

          {/* Second story section */}
          <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-20">
            <AnimatedSection
              direction="left"
              className="relative order-2 lg:order-1"
            >
              <div className="relative h-80 overflow-hidden rounded-3xl shadow-2xl lg:h-105">
                <Image
                  src="/assets/granel.png"
                  alt="Produtos naturais selecionados da GreenSouk"
                  fill
                  className="object-cover"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" className="order-1 lg:order-2">
              <span className="text-brand-accent mb-4 block text-xs font-semibold tracking-widest uppercase">
                Nossa abordagem
              </span>
              <h2 className="section-title mb-6 text-white">
                Curadoria com critério e carinho
              </h2>
              <div className="space-y-4 leading-relaxed text-gray-400">
                <p>
                  Não vendemos qualquer produto. Cada item que chega à GreenSouk
                  passa por uma avaliação detalhada: origem, certificações,
                  composição e, claro, o sabor. Trabalhamos com fornecedores de
                  confiança que compartilham nossos valores.
                </p>
                <p>
                  Nossa equipe está sempre em capacitação constante para
                  oferecer o melhor atendimento, tirar dúvidas sobre
                  propriedades dos produtos e ajudar cada cliente a encontrar o
                  que melhor atende suas necessidades.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { n: "500+", label: "Produtos" },
                  { n: "2", label: "Lojas físicas" },
                  { n: "10+", label: "Anos de mercado" },
                  { n: "100%", label: "Natural" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <p className="font-display text-brand-accent text-2xl font-bold">
                      {stat.n}
                    </p>
                    <p className="text-sm font-medium text-gray-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== MISSION / VISION / VALUES ===== */}
      <section className="overflow-hidden bg-gray-950 py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-10 text-center sm:mb-14">
            <h2 className="section-title text-white">
              Missão, Visão e Valores
            </h2>
            <p className="section-subtitle mx-auto text-gray-400">
              Os pilares que guiam cada decisão que tomamos.
            </p>
          </AnimatedSection>

          {/* Mission + Vision */}
          <div className="mb-10 grid gap-6 md:grid-cols-2">
            <AnimatedSection
              direction="left"
              className="bg-brand-primary relative overflow-hidden rounded-3xl p-8 text-white"
            >
              <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-white/5 blur-2xl" />
              <span className="mb-4 block text-4xl">🎯</span>
              <h3 className="font-display mb-3 text-xl font-bold">
                Nossa Missão
              </h3>
              <p className="leading-relaxed text-green-200">
                Democratizar o acesso a produtos naturais de qualidade, tornando
                o estilo de vida saudável acessível para todas as pessoas em
                Campo Grande e região, com preços justos e atendimento
                humanizado.
              </p>
            </AnimatedSection>

            <AnimatedSection
              direction="right"
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8"
            >
              <div className="bg-brand-accent/5 absolute right-0 bottom-0 h-32 w-32 rounded-full blur-2xl" />
              <span className="mb-4 block text-4xl">🔭</span>
              <h3 className="font-display mb-3 text-xl font-bold text-white">
                Nossa Visão
              </h3>
              <p className="leading-relaxed text-gray-400">
                Ser o mercado natural de referência em Mato Grosso do Sul,
                reconhecido pela qualidade dos produtos, excelência no
                atendimento e pelo impacto positivo na saúde e bem-estar de toda
                a comunidade.
              </p>
            </AnimatedSection>
          </div>

          {/* Values */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <AnimatedSection
                key={i}
                delay={i * 100}
                className="hover:border-brand-accent rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:shadow-black/20"
              >
                <span className="mb-3 block text-3xl">{value.icon}</span>
                <h3 className="mb-2 font-semibold text-white">{value.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">
                  {value.description}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== DIFFERENTIALS ===== */}
      <section className="overflow-hidden bg-gray-950 py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <AnimatedSection direction="left">
              <span className="text-brand-accent mb-4 block text-xs font-semibold tracking-widest uppercase">
                O que nos diferencia
              </span>
              <h2 className="section-title mb-6 text-white">
                Por que a GreenSouk é especial?
              </h2>
              <div className="space-y-5">
                {[
                  {
                    title: "Produtos cuidadosamente selecionados",
                    desc: "Cada produto passa por nossa curadoria antes de chegar até você.",
                  },
                  {
                    title: "Preços que cabem no bolso",
                    desc: "Negociamos direto com fornecedores para oferecer os melhores preços.",
                  },
                  {
                    title: "Atendimento via WhatsApp",
                    desc: "Sem filas, sem complicação. Compre pelo WhatsApp com toda a comodidade.",
                  },
                  {
                    title: "Equipe especializada",
                    desc: "Nossa equipe está pronta para orientar você na escolha certa.",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="bg-brand-accent/10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                      <svg
                        className="text-brand-accent h-3.5 w-3.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-gray-400">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={buildWhatsAppUrl(
                    WHATSAPP_NUMBER,
                    "Olá! Quero conhecer a GreenSouk.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <svg
                    className="h-4 w-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zm-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884zm8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Falar com a gente
                </a>
                <Link
                  href="/catalogo"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:border-white/25 hover:bg-white/12"
                >
                  Ver catálogo
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" className="relative">
              <div className="relative h-80 overflow-hidden rounded-3xl shadow-2xl lg:h-125">
                <Image
                  src="/assets/fundo-principal.png"
                  alt="Produtos naturais de qualidade GreenSouk"
                  fill
                  className="object-cover"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}
