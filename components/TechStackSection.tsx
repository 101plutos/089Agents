import { ArrowRight, Cpu, Plug, Cloud } from "lucide-react";

const techCards = [
  {
    icon: Cpu,
    title: "OpenClaw Gateway",
    body: "Zentrales KI-Betriebssystem für alle Agenten. Kein fragiles Python-Script – ein stabiler, deploybarer Gateway für alle Kanäle: Telegram, WhatsApp, E-Mail, Web.",
    tag: "Agent Runtime",
    tagColor: "bg-blue-100 text-blue-700",
  },
  {
    icon: Plug,
    title: "MCP Skills",
    body: "Standardisierte Konnektoren nach Model Context Protocol. DATEV, Lexware, Notion, Google Sheets, REST APIs – plug & play, keine fragile Custom-Integration pro Client.",
    tag: "Integrationen",
    tagColor: "bg-purple-100 text-purple-700",
  },
  {
    icon: Cloud,
    title: "Hetzner Cloud (DE)",
    body: "GPU-Instanzen in Frankfurt und Nürnberg. Lokale LLMs (Llama 3) für maximale Datenprivacy. Vorhersagbare Kosten, kein AWS-Vendor-Lock-in, 100% EU-Jurisdiktion.",
    tag: "Hosting & Compute",
    tagColor: "bg-green-100 text-green-700",
  },
];

const archSteps = [
  { label: "Ihr Team", sub: "Telegram · WhatsApp · E-Mail · Web" },
  { label: "OpenClaw Gateway", sub: "Reasoning · Memory · Guardrails" },
  { label: "MCP Skills", sub: "DATEV · Lexware · CRM · Docs" },
  { label: "Ihre Systeme", sub: "ERP · DB · Buchhaltung · APIs" },
];

export default function TechStackSection() {
  return (
    <section className="section bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-accent bg-blue-50 rounded-full mb-4 uppercase tracking-wider">
            Technologie
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-4">
            Enterprise-Architektur, Solo-Agilität
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Kein Skript-Chaos, kein Vendor-Lock-in. Eine standardisierte Hub-and-Spoke-Architektur,
            die einmal gebaut und für jeden Client in unter 15 Minuten deployt wird.
          </p>
        </div>

        {/* Architecture diagram */}
        <div className="bg-white border border-gray-200 rounded-2xl p-8 mb-10 overflow-x-auto">
          <div className="flex items-center justify-center gap-0 min-w-max mx-auto">
            {archSteps.map((step, i) => (
              <div key={step.label} className="flex items-center">
                <div className="flex flex-col items-center text-center w-40">
                  <div
                    className={`w-full rounded-xl border-2 px-3 py-3 ${
                      i === 1
                        ? "bg-[#0F172A] border-accent text-white"
                        : "bg-gray-50 border-gray-200 text-[#0F172A]"
                    }`}
                  >
                    <div className={`text-xs font-bold mb-1 ${i === 1 ? "text-white" : "text-[#0F172A]"}`}>
                      {step.label}
                    </div>
                    <div className={`text-xs leading-tight ${i === 1 ? "text-gray-400" : "text-gray-400"}`}>
                      {step.sub}
                    </div>
                  </div>
                </div>
                {i < archSteps.length - 1 && (
                  <div className="flex items-center px-2">
                    <ArrowRight className="w-5 h-5 text-accent flex-shrink-0" />
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-5">
            Alle Komponenten laufen auf Hetzner-Servern in Deutschland · DSGVO-konform by design
          </p>
        </div>

        {/* Tech cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {techCards.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-2xl border border-gray-200 p-7 shadow-sm card-hover"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-[#0F172A] flex items-center justify-center">
                  <card.icon className="w-5 h-5 text-accent" />
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${card.tagColor}`}>
                  {card.tag}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] mb-2">{card.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
