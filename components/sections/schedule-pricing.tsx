"use client"

import {
  brand,
  pricingCards,
  pricingHighlights,
  scheduleContactInfo,
} from "@/lib/site-config"

type AnimatedSectionProps = {
  isVisible: boolean
  setSectionRef: (id: string, element: HTMLElement | null) => void
}

export function ScheduleSection({ isVisible, setSectionRef }: AnimatedSectionProps) {
  void isVisible
  void setSectionRef
  return null
}

export function PricingSection({ isVisible, setSectionRef }: AnimatedSectionProps) {
  return (
    <section
      id="prezzi"
      ref={(element) => setSectionRef("prezzi", element)}
      style={{ background: "radial-gradient(ellipse at 85% 40%, #161616 0%, #111111 60%, #080808 100%)" }}
      className={`bg-card py-24 transition-all duration-700 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 px-4 text-left lg:px-0 lg:text-center">
          <h2 className="mb-4 text-left font-serif text-4xl font-bold text-foreground sm:text-5xl lg:text-center">Iscrizioni & Prezzi</h2>
          <p className="max-w-none text-lg text-pretty text-foreground lg:mx-auto lg:max-w-2xl">
            Scegli la formula piu adatta a te. Per informazioni su costi, disponibilita e lezioni di prova contattaci direttamente.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {pricingCards.map((card) => {
            const Icon = card.Icon
            return (
              <div key={card.title} className="rounded-sm border border-border bg-card p-6 transition-colors hover:border-primary">
                <Icon size={32} className="mb-4 text-primary" />
                <h3 className="mb-3 font-serif text-lg font-bold text-foreground">{card.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{card.description}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 rounded-sm border border-border bg-card p-6 md:grid-cols-2">
          {pricingHighlights.map((item) => {
            const Icon = item.Icon
            return (
              <div key={item.title} className="flex gap-4">
                <Icon size={28} className="mt-1 shrink-0 text-primary" />
                <div>
                  <h4 className="mb-2 font-serif font-bold text-foreground">{item.title}</h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-sm border border-border bg-card p-6">
            <h3 className="mb-4 font-serif text-xl font-bold text-foreground">Orari di Segreteria e Attivita</h3>
            <div className="space-y-2 text-sm leading-relaxed text-muted-foreground">
              {brand.hours.split("\n").map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
          </div>
          <div className="rounded-sm border border-border bg-card p-6">
            <h3 className="mb-4 font-serif text-xl font-bold text-foreground">Info e Iscrizioni</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Ci trovi a {scheduleContactInfo.address}. Per conoscere disponibilita, costi e programmi attivi puoi contattarci al {scheduleContactInfo.phone} o scriverci su WhatsApp.
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="mb-4 text-sm text-muted-foreground italic">
            Vuoi sapere di piu? Contattaci per un preventivo personalizzato e per prenotare la tua lezione di prova.
          </p>
          <a href="#contatti" className="inline-block rounded-sm bg-primary px-8 py-3 font-bold text-primary-foreground">
            Richiedi Informazioni
          </a>
        </div>
      </div>
    </section>
  )
}
