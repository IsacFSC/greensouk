import type { Metadata } from "next";
import AnimatedSection from "@/components/AnimatedSection";
import StoreMap from "@/components/StoreMap";
import {
  buildWhatsAppUrl,
  WHATSAPP_STORE_1,
  WHATSAPP_STORE_2,
} from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Entre em contato com a GreenSouk. Encontre nossos endereços, telefones e fale pelo WhatsApp. Duas lojas em Campo Grande – MS.",
};

const stores = [
  {
    name: "GreenSouk — Jardim São Lourenço",
    address: "Rua Marquês de Lavradio, 626",
    city: "Campo Grande – MS",
    phone: "(67) 9 8146-0154",
    whatsapp: WHATSAPP_STORE_1,
    email: "loja1@greensouk.com.br",
    hours: [
      { day: "Segunda a Sexta", time: "08:00 – 18:30" },
      { day: "Sábado", time: "08:00 – 13:00" },
      { day: "Domingo", time: "Fechado" },
    ],
    lat: -20.4718,
    lng: -54.5752,
    googleMapsUrl:
      "https://maps.google.com/?q=Rua+Marquês+de+Lavradio,+626,+Jardim+São+Lourenço,+Campo+Grande,+MS",
  },
  {
    name: "GreenSouk — Vila Planalto",
    address: "Rua Antônio Maria Coelho, 196",
    city: "Campo Grande – MS",
    phone: "(67) 9 9977-9718",
    whatsapp: WHATSAPP_STORE_2,
    email: "loja2@greensouk.com.br",
    hours: [
      { day: "Segunda a Sexta", time: "08:00 – 18:30" },
      { day: "Sábado", time: "08:00 – 13:00" },
      { day: "Domingo", time: "Fechado" },
    ],
    lat: -20.5018,
    lng: -54.6089,
    googleMapsUrl:
      "https://maps.google.com/?q=Rua+Antônio+Maria+Coelho,+196,+Vila+Planalto,+Campo+Grande,+MS",
  },
];

export default function ContactPage() {
  return (
    <div className="bg-teal-950 pt-20">
      {/* ===== HERO ===== */}
      <section className="bg-brand-primary relative overflow-hidden py-12 sm:py-16 lg:py-20">
        <div className="bg-hero-pattern absolute inset-0 opacity-5" />
        <div className="bg-brand-accent/10 absolute top-0 right-0 h-80 w-80 rounded-full blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <AnimatedSection>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-green-200">
              📍 Nossas lojas
            </span>
            <h1 className="font-display mb-4 text-4xl font-bold text-white sm:text-5xl">
              Fale com a GreenSouk
            </h1>
            <p className="mx-auto max-w-xl text-lg text-green-200">
              Estamos em dois endereços em Campo Grande para atender você. Ou
              fale conosco agora pelo WhatsApp!
            </p>
          </AnimatedSection>

          {/* Quick CTA buttons */}
          <AnimatedSection
            delay={200}
            className="mt-8 flex flex-wrap justify-center gap-3"
          >
            <a
              href={buildWhatsAppUrl(
                WHATSAPP_STORE_1,
                "Olá! Vim pelo site e gostaria de mais informações.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zm-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884zm8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Loja 1 - Jardim São Lourenço
            </a>
            <a
              href={buildWhatsAppUrl(
                WHATSAPP_STORE_2,
                "Olá! Vim pelo site e gostaria de mais informações.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zm-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884zm8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Loja 2 - Vila Planalto
            </a>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== STORE CARDS ===== */}
      <section className="bg-gray-950 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {stores.map((store, i) => (
              <AnimatedSection
                key={i}
                delay={i * 150}
                className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition-all duration-300 hover:border-white/20"
              >
                {/* Map */}
                <StoreMap
                  lat={store.lat}
                  lng={store.lng}
                  name={store.name}
                  googleMapsUrl={store.googleMapsUrl}
                  containerClassName="h-52"
                />

                <div className="p-6 lg:p-8">
                  <h2 className="font-display mb-5 text-xl font-bold text-white">
                    {store.name}
                  </h2>

                  {/* Info list */}
                  <div className="mb-6 space-y-4">
                    {/* Address */}
                    <div className="flex items-start gap-3">
                      <span className="bg-brand-accent/10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
                        <svg
                          className="text-brand-accent h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      </span>
                      <div>
                        <p className="mb-0.5 text-xs font-semibold tracking-wide text-gray-400 uppercase">
                          Endereço
                        </p>
                        <p className="text-sm text-gray-400">{store.address}</p>
                        <p className="text-xs text-gray-500">{store.city}</p>
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="flex items-start gap-3">
                      <span className="bg-brand-accent/10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
                        <svg
                          className="text-brand-accent h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                          />
                        </svg>
                      </span>
                      <div>
                        <p className="mb-0.5 text-xs font-semibold tracking-wide text-gray-400 uppercase">
                          Telefone
                        </p>
                        <a
                          href={`tel:+${store.whatsapp}`}
                          className="hover:text-brand-accent text-sm text-gray-400 transition-colors"
                        >
                          {store.phone}
                        </a>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-start gap-3">
                      <span className="bg-brand-accent/10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
                        <svg
                          className="text-brand-accent h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                      </span>
                      <div>
                        <p className="mb-0.5 text-xs font-semibold tracking-wide text-gray-400 uppercase">
                          E-mail
                        </p>
                        <a
                          href={`mailto:${store.email}`}
                          className="hover:text-brand-accent text-sm text-gray-400 transition-colors"
                        >
                          {store.email}
                        </a>
                      </div>
                    </div>

                    {/* Hours */}
                    <div className="flex items-start gap-3">
                      <span className="bg-brand-accent/10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
                        <svg
                          className="text-brand-accent h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </span>
                      <div>
                        <p className="mb-1 text-xs font-semibold tracking-wide text-gray-400 uppercase">
                          Horário de Funcionamento
                        </p>
                        <div className="space-y-0.5">
                          {store.hours.map((h) => (
                            <p key={h.day} className="text-sm text-gray-400">
                              <span className="text-gray-500">{h.day}:</span>{" "}
                              {h.time}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp CTA */}
                  <a
                    href={buildWhatsAppUrl(
                      store.whatsapp,
                      `Olá! Quero falar com a ${store.name}.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp w-full justify-center"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zm-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884zm8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Falar com esta loja
                  </a>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SOCIAL / CTA ===== */}
      <section className="bg-gray-950 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <AnimatedSection>
            <h2 className="section-title mb-3 text-white">
              Siga a GreenSouk nas redes sociais
            </h2>
            <p className="section-subtitle mx-auto mb-8 text-gray-400">
              Fique por dentro das novidades, promoções e dicas de saúde.
            </p>
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
              <a
                href="https://www.instagram.com/greensoukmercado/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-purple-500 via-pink-500 to-orange-400 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-pink-500/20"
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
                @greensoukmercado
              </a>
              <a
                href="https://www.facebook.com/greensoukmercadonatural/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#1877F2] px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1565c0] hover:shadow-lg hover:shadow-blue-500/20"
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                @greensoukmercado
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
