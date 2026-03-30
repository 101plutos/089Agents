import { Shield, FileCheck, Server } from "lucide-react";

const pillars = [
  {
    icon: Shield,
    title: "DSGVO-konform",
    body: "Alle KI-Systeme laufen ausschließlich auf Hetzner-Servern in Deutschland. Keine Datenübertragung in Drittländer. Vollständig EU-compliant – nicht durch Checkbox, sondern durch Architektur.",
    color: "bg-blue-50 text-accent",
  },
  {
    icon: FileCheck,
    title: "EU AI Act Ready",
    body: "Ab August 2026 ist der EU AI Act für alle KI-Systeme verbindlich. Wir bauen Compliance-by-Design: Activity-Logging, Transparenz und Auditierbarkeit sind Standard – kein teures Nacharbeiten.",
    color: "bg-green-50 text-green-600",
  },
  {
    icon: Server,
    title: "Datensouveränität",
    body: "Ihre Daten verlassen nie Ihre Systeme. Auf Wunsch betreiben wir lokale LLMs via Llama 3 auf Hetzner GPU-Instanzen – maximale Kontrolle, volle Transparenz, kein Vendor-Lock-in bei US-Anbietern.",
    color: "bg-purple-50 text-purple-600",
  },
];

export default function ComplianceSection() {
  return (
    <section className="section bg-[#0F172A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Trust banner */}
        <div className="flex items-center justify-center gap-3 mb-12 px-5 py-3 bg-accent/10 border border-accent/20 rounded-full w-fit mx-auto">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-accent text-sm font-semibold">
            Alle KI-Systeme werden ausschließlich auf deutschen Hetzner-Servern betrieben
          </span>
        </div>

        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-accent bg-accent/10 rounded-full mb-4 uppercase tracking-wider">
            Compliance & Datenschutz
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            DSGVO-konform. EU AI Act ready.
            <br />
            <span className="text-accent">Daten bleiben in Deutschland.</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Im DACH-Mittelstand ist Datenschutz kein Nice-to-have. Deshalb ist er bei uns
            keine Funktion – sondern die Architektur.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="bg-white/5 border border-white/10 rounded-2xl p-7 flex flex-col gap-4"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${p.color}`}
              >
                <p.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">{p.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{p.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-500 text-sm">
            Jeder AI Readiness Audit beinhaltet einen vollständigen DSGVO- und EU AI Act Compliance-Check.{" "}
            <a href="#kontakt" className="text-accent hover:text-blue-400 font-medium transition-colors">
              Audit anfragen →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
