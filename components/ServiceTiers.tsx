import Link from "next/link";
import { CheckCircle, ArrowRight, Star, Microscope, Cpu, Building, RefreshCw } from "lucide-react";

interface Tier {
  id: string;
  icon: React.ElementType;
  badge: string;
  name: string;
  tagline: string;
  price: string;
  priceNote: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
}

const TIERS: Tier[] = [
  {
    id: "audit",
    icon: Microscope,
    badge: "Einstieg",
    name: "AI Readiness & Compliance Audit",
    tagline: "Einmalige Analyse",
    price: "800–1.500 €",
    priceNote: "einmalige Projektgebühr",
    description:
      "Ihr strukturierter Einstieg. Wir kartieren Ihr Automatisierungspotenzial, prüfen DSGVO- und EU AI Act-Compliance und liefern eine konkrete Roadmap – in einer Woche.",
    features: [
      "Strukturierte Prozessanalyse (3–4 Std.)",
      "Identifikation der Top-3-Automatisierungen",
      "DSGVO & EU AI Act Compliance-Check",
      "Software-Stack-Audit (DATEV, Lexware, ERP)",
      "Persönlicher Automatisierungs-Fahrplan (PDF)",
      "Festpreis, kein Folgeauftrag nötig",
    ],
    cta: "Audit anfragen",
    highlighted: false,
  },
  {
    id: "build",
    icon: Cpu,
    badge: "Empfohlen",
    name: "Core Automation Build",
    tagline: "Kern-Implementierung",
    price: "3.500–6.000 €",
    priceNote: "einmalige Projektgebühr",
    description:
      "Deployment Ihres ersten KI-Agenten – basierend auf den Ergebnissen des Audits. Telegram-Bot, Dokumenten-Pipeline oder interner Assistent: fertig in 3–4 Wochen.",
    features: [
      "1 vollständiger KI-Agent / Workflow",
      "DATEV / Lexware / CRM-Integration",
      "Hetzner-Hosting (DE, DSGVO-konform)",
      "EU AI Act Logging & Auditierbarkeit",
      "30 Tage Hypercare nach Go-live",
      "Übergabe & Team-Training (aufgezeichnet)",
    ],
    cta: "Build anfragen",
    highlighted: true,
  },
  {
    id: "enterprise",
    icon: Building,
    badge: "Enterprise",
    name: "Enterprise Integration",
    tagline: "Komplexe Systeme",
    price: "8.000–15.000+ €",
    priceNote: "einmalige Projektgebühr",
    description:
      "Für Unternehmen mit komplexen Legacy-Systemen: mehrstufige Workflows, tiefe DATEV/Lexware-API-Integration, OCR-Pipelines und Multi-Agenten-Architekturen.",
    features: [
      "Multi-Agent-Workflow (3+ Agenten)",
      "Tiefe DATEV / Lexware API-Integration",
      "OCR & Dokumentenextraktion",
      "Lokale LLM-Option (Llama 3 auf Hetzner GPU)",
      "Benutzerdefinierte SLA & Prioritäts-Support",
      "Vollständige EU AI Act Compliance-Dokumentation",
    ],
    cta: "Enterprise anfragen",
    highlighted: false,
  },
  {
    id: "managed",
    icon: RefreshCw,
    badge: "Laufend",
    name: "Managed AI Infrastructure",
    tagline: "Monatliches Retainer",
    price: "400–1.200 €",
    priceNote: "pro Monat (SLA-backed)",
    description:
      "Ihr KI-System läuft – wir halten es am Laufen. Hosting, Monitoring, Prompt-Optimierung und monatlicher Compliance-Report inklusive.",
    features: [
      "Hetzner-Hosting & Uptime-SLA",
      "API-Token-Management & Cost-Control",
      "Monatlicher EU AI Act Compliance-Report",
      "Prompt-Drift-Monitoring & Korrekturen",
      "Neue Mini-Use-Cases on demand",
      "Laufzeit: 3–6 Monate (auto-renewal)",
    ],
    cta: "Retainer anfragen",
    highlighted: false,
  },
];

export default function ServiceTiers() {
  return (
    <section id="leistungen" className="section bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-accent bg-blue-50 rounded-full mb-4 uppercase tracking-wider">
            Unsere Pakete
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-4">
            Transparente Preise, klare Leistungen
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Keine versteckten Kosten. Kein Stundensatz-Chaos. Jedes Engagement
            beginnt mit dem AI Readiness Audit – damit Sie genau wissen, was sich lohnt.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {TIERS.map((tier) => {
            const Icon = tier.icon;
            return (
              <div
                key={tier.id}
                className={`relative rounded-2xl p-6 flex flex-col ${
                  tier.highlighted
                    ? "bg-[#0F172A] text-white shadow-2xl shadow-slate-900/30 md:scale-105"
                    : "bg-white border border-gray-200 card-hover"
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <div className="flex items-center gap-1 bg-accent px-3 py-1 rounded-full text-xs font-bold text-white shadow-lg">
                      <Star className="w-3 h-3" />
                      {tier.badge}
                    </div>
                  </div>
                )}

                {!tier.highlighted && (
                  <div className="mb-3">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      tier.id === "audit" ? "bg-blue-50 text-blue-600" :
                      tier.id === "enterprise" ? "bg-purple-50 text-purple-600" :
                      "bg-green-50 text-green-600"
                    }`}>
                      {tier.badge}
                    </span>
                  </div>
                )}

                <div className="mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                    tier.highlighted ? "bg-accent/20" : "bg-gray-100"
                  }`}>
                    <Icon className={`w-5 h-5 ${tier.highlighted ? "text-accent" : "text-gray-600"}`} />
                  </div>
                  <div className={`text-xs font-semibold uppercase tracking-wider mb-1 ${
                    tier.highlighted ? "text-accent" : "text-gray-400"
                  }`}>
                    {tier.tagline}
                  </div>
                  <h3 className={`text-base font-bold leading-tight mb-2 ${
                    tier.highlighted ? "text-white" : "text-[#0F172A]"
                  }`}>
                    {tier.name}
                  </h3>
                  <p className={`text-xs leading-relaxed ${
                    tier.highlighted ? "text-gray-300" : "text-gray-500"
                  }`}>
                    {tier.description}
                  </p>
                </div>

                <div className="mb-5">
                  <div className={`text-2xl font-bold ${
                    tier.highlighted ? "text-white" : "text-[#0F172A]"
                  }`}>
                    {tier.price}
                  </div>
                  <div className={`text-xs mt-0.5 ${
                    tier.highlighted ? "text-gray-400" : "text-gray-400"
                  }`}>
                    {tier.priceNote}
                  </div>
                </div>

                <ul className="space-y-2.5 mb-7 flex-1">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckCircle className={`w-3.5 h-3.5 flex-shrink-0 mt-0.5 ${
                        tier.highlighted ? "text-accent" : "text-green-500"
                      }`} />
                      <span className={`text-xs ${
                        tier.highlighted ? "text-gray-200" : "text-gray-600"
                      }`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="#kontakt"
                  className={`group flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl font-semibold text-xs transition-all ${
                    tier.highlighted
                      ? "bg-accent hover:bg-blue-600 text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40"
                      : "bg-gray-50 hover:bg-gray-100 border border-gray-200 text-[#0F172A]"
                  }`}
                >
                  {tier.cta}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-gray-400">
            Starten Sie mit dem AI Readiness Audit – er zeigt genau, welches Paket für Ihr Unternehmen passt.{" "}
            <Link
              href="#kontakt"
              className="text-accent hover:text-blue-600 font-medium transition-colors"
            >
              Audit anfragen →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
