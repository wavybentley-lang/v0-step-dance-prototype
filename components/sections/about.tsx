"use client"

import Image from "next/image"

import { brand } from "@/lib/site-config"

type AboutSectionProps = {
  isVisible: boolean
  setSectionRef: (id: string, element: HTMLElement | null) => void
  bioOpen: boolean
  setBioOpen: (open: boolean) => void
}

export function AboutSection({ isVisible, setSectionRef }: AboutSectionProps) {
  return (
    <section
      id="chi-siamo"
      ref={(element) => setSectionRef("chi-siamo", element)}
      style={{ background: "radial-gradient(ellipse at 20% 60%, #161616 0%, #111111 60%, #0A0A0A 100%)" }}
      className={`bg-card py-20 transition-all duration-700 sm:py-28 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-border bg-secondary">
            <Image
              src="/newgeneration/chisiamo.jpg"
              alt={brand.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-primary uppercase">FORMIAMO DANZATORI, ISPIRIAMO PERSONE</p>
            <h2 className="mb-6 font-serif text-4xl font-bold text-foreground sm:text-5xl">
              Chi Siamo
            </h2>
            <div className="space-y-5 text-lg leading-relaxed text-pretty text-foreground">
              <p>
                Nel cuore di Ciampino, Step Dance School e uno spazio dedicato alla crescita artistica di bambini, ragazzi e adulti.
              </p>
              <p>
                {brand.name} accoglie ogni allievo in un ambiente curato, dinamico e attento al percorso personale di ciascuno.
              </p>
              <p>
                La scuola propone corsi di danza, canto, recitazione, musical theatre, musica e pole dance con programmi dedicati per bambini, teen e adulti.
              </p>
              <p>
                Lavoriamo su tecnica, coordinazione, interpretazione e presenza scenica, adattando il percorso al livello e agli obiettivi di ciascuno.
              </p>
              <p>
                In Via E. Reverberi accompagniamo ogni talento passo dopo passo, con l'obiettivo di trasformare passione, studio e disciplina in esperienza concreta.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
