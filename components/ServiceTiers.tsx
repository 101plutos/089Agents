import Link from "next/link";
import { CheckCircle, ArrowRight, Star } from "lucide-react";
import { ServiceTier } from "@/lib/types";

const TIERS: ServiceTier[] = [
  {
    id: "starter",
    name: "AI Pilot",
    germanName: "Einmal-Projekt",
    price: "900–1.500 €",
    priceNote: "einmalige Projektgebühr",
    description:
      "Perfekt für einen ersten, konkreten Use Case. Wir bauen, testen und übergeben – in 2–4 Wochen.",
    features: [
      "1 KI-Use-Case (z.B. FAQ-Bot, E-Mail-Triage)",
      "Technische Umsetzung & Integration",
      "Dokumentation & Übergabe",
      "2 Wochen Post-Launch-Support",
      "Videotraining für Ihr Team",
      "Festpreis, keine Überraschungen",
    ],
    cta: "Pilot anfragen",
    highlighted: false,
  },
  {
    id: "growth",
    name: "AI Operations",
    germanName: "Wachstums-Projekt",
    price: "2.500–4.500 €",
    priceNote: "einmalige Projektgebühr",
    description:
      "Für Unternehmen, die 2–3 Prozesse gleichzeitig automatisieren wollen – mit tieferer Integration.",
    features: [
      "2–3 KI-Automatisierungs-Workflows",
      "CRM / ERP / E-Mail-Integration",
      "Individuelle KI-Modell-Konfiguration",
      "Dashboard & Monitoring",
      "Schulung für Ihr Team",
      "30 Tage Support & Optimierung",
    ],
    cta: "Operations anfragen",
    highlighted: true,
  },
  {
    id: "retainer",
    name: "AI Care & Evolve",
    germanName: "Monatliches Retainer",
    price: "600–1.500 €",
    priceNote: "pro Monat",
    description:
      "Für Kunden, die ihre KI kontinuierlich weiterentwickeln und optimieren wollen.",
    features: [
      "Monatliche Optimierungsrunden",
      "Neue Use Cases on demand",
      "Prioritäts-Support (24h Reaktionszeit)",
      "Monatliches Performance-Review",
      "Prompt- & Modell-Tuning",
      "Flexibel kündbar (1 Monat)",
    ],
    cta: "Retainer anfragen",
    highlighted: false,
  },
];

export default function ServiceTiers() {
  return (
    <section id="leistungen" className="section bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-accent bg-blue-50 rounded-full mb-4 uppercase tracking-wider">
            Unsere Pakete
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-4">
            Transparente Preise, klare Leistungen
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Keine versteckten Kosten. Kein Stundensatz-Chaos. Sie wissen vorher
            genau, was Sie bekommen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`relative rounded-2xl p-7 flex flex-col ${
                tier.highlighted
                  ? "bg-[#0F172A] text-white shadow-2xl shadow-slate-900/30 scale-105"
                  : "bg-white border border-gray-200 card-hover"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1 bg-accent px-3 py-1 rounded-full text-xs font-bold text-white shadow-lg">
                    <Star className="w-3 h-3" />
                    Empfohlen
                  </div>
                </div>
              )}

              <div className="mb-5">
                <div
                  className={`text-xs font-semibold uppercase tracking-wider mb-2 ${
                    tier.highlighted ? "text-accent" : "text-gray-400"
                  }`}
                >
                  {tier.germanName}
                </div>
                <h3
                  className={`text-xl font-bold mb-1 ${
                    tier.highlighted ? "text-white" : "text-[#0F172A]"
                  }`}
                >
                  {tier.name}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    tier.highlighted ? "text-gray-300" : "text-gray-500"
                  }`}
                >
                  {tier.description}
                </p>
              </div>

              <div className="mb-6">
                <div
                  className={`text-3xl font-bold ${
                    tier.highlighted ? "text-white" : "text-[#0F172A]"
                  }`}
                >
                  {tier.price}
                </div>
                <div
                  className={`text-xs mt-1 ${
                    tier.highlighted ? "text-gray-400" : "text-gray-400"
                  }`}
                >
                  {tier.priceNote}
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <CheckCircle
                      className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                        tier.highlighted ? "text-accent" : "text-green-500"
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        tier.highlighted ? "text-gray-200" : "text-gray-600"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="#kontakt"
                className={`group flex items-center justify-center gap-2 w-full py-3 px-5 rounded-xl font-semibold text-sm transition-all ${
                  tier.highlighted
                    ? "bg-accent hover:bg-blue-600 text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40"
                    : "bg-gray-50 hover:bg-gray-100 border border-gray-200 text-[#0F172A]"
                }`}
              >
                {tier.cta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-gray-400">
            Unsicher, welches Paket passt?{" "}
            <Link
              href="#kontakt"
              className="text-accent hover:text-blue-600 font-medium transition-colors"
            >
              Kostenloses 30-Minuten-Erstgespräch buchen →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
