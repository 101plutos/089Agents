import Link from "next/link";
import { ArrowRight, Bot, Zap, MessageSquare, Globe } from "lucide-react";

const DEMO_MESSAGES = [
  {
    role: "user",
    content: "Was kostet ein KI-Pilot für unseren Kundenservice?",
  },
  {
    role: "assistant",
    content:
      "Für einen Kundenservice-Piloten rechnen Sie mit 900–1.500 EUR einmalig. In 2–4 Wochen bauen wir einen FAQ-Assistenten, der die häufigsten Anfragen Ihrer Kunden automatisch beantwortet. Ich würde gerne mehr über Ihr Volumen erfahren – wie viele Anfragen erhalten Sie durchschnittlich pro Woche?",
  },
  {
    role: "user",
    content: "Etwa 80–100 pro Woche, hauptsächlich Lieferstatus-Fragen.",
  },
  {
    role: "assistant",
    content:
      "Das ist ein idealer Use Case für den AI Pilot. Bei 80–100 Anfragen/Woche kann ein gut trainierter Assistent 65–75 % davon vollautomatisch beantworten – das spart Ihrem Team 8–12 Stunden pro Woche. Wollen Sie das in einem kurzen Call konkretisieren?",
  },
];

export default function FrancescaSection() {
  return (
    <section id="demo" className="section bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div>
            <span className="inline-block px-3 py-1 text-xs font-semibold text-accent bg-blue-50 rounded-full mb-4 uppercase tracking-wider">
              Live Demo
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-5">
              Erleben Sie Francesca in Aktion
            </h2>
            <p className="text-lg text-gray-500 leading-relaxed mb-6">
              Francesca ist unsere Demo-KI-Assistentin, die zeigt, wie ein
              solcher Assistent in Ihrem Unternehmen aussehen und funktionieren
              würde.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Stellen Sie Fragen zu Automatisierung, Paketen oder konkreten
              Use Cases – auf Deutsch oder Englisch. Francesca antwortet in
              Echtzeit und gibt Ihnen ein Gefühl für das Mögliche.
            </p>

            <div className="space-y-4 mb-8">
              {[
                {
                  icon: Bot,
                  title: "Powered by Claude",
                  desc: "Anthropics neuestes Modell für präzise, natürliche Antworten",
                },
                {
                  icon: Globe,
                  title: "Deutsch & Englisch",
                  desc: "Antwortet automatisch in Ihrer Sprache",
                },
                {
                  icon: Zap,
                  title: "Echtzeit-Streaming",
                  desc: "Antworten erscheinen Wort für Wort, wie bei einem echten Chat",
                },
                {
                  icon: MessageSquare,
                  title: "Beratungswissen",
                  desc: "Kennt alle Pakete, Preise und typische Anwendungsfälle",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-[#0F172A]">
                      {item.title}
                    </div>
                    <div className="text-sm text-gray-500">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/demo"
              className="group inline-flex items-center gap-2 px-6 py-3.5 bg-accent hover:bg-blue-600 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:-translate-y-0.5"
            >
              Demo starten
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Right: Chat Preview */}
          <div className="relative">
            {/* Decorative background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-gray-100 rounded-3xl transform rotate-1" />

            <div className="relative bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
              {/* Chat header */}
              <div className="bg-[#0F172A] px-5 py-3.5 flex items-center gap-3">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    Francesca AI
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                    <span className="text-xs text-gray-400">Online</span>
                  </div>
                </div>
                <div className="ml-auto">
                  <span className="text-xs px-2 py-0.5 bg-accent/20 text-accent rounded-full font-medium">
                    Demo
                  </span>
                </div>
              </div>

              {/* Messages preview */}
              <div className="p-5 space-y-4 max-h-80 overflow-hidden">
                {DEMO_MESSAGES.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-2.5 ${
                      msg.role === "user" ? "flex-row-reverse" : ""
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                        msg.role === "user" ? "bg-gray-200" : "bg-accent"
                      }`}
                    >
                      {msg.role === "user" ? (
                        <span className="text-xs font-bold text-gray-600">
                          Sie
                        </span>
                      ) : (
                        <Bot className="w-3.5 h-3.5 text-white" />
                      )}
                    </div>
                    <div
                      className={`max-w-[80%] px-3.5 py-2.5 rounded-xl text-xs leading-relaxed ${
                        msg.role === "user"
                          ? "bg-accent text-white rounded-tr-sm"
                          : "bg-gray-50 border border-gray-200 text-gray-700 rounded-tl-sm"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input preview */}
              <div className="px-5 pb-5">
                <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50">
                  <span className="text-sm text-gray-400 flex-1">
                    Ihre Frage...
                  </span>
                  <div className="w-7 h-7 bg-accent rounded-lg flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5 text-white" />
                  </div>
                </div>
                <p className="text-center text-xs text-gray-400 mt-2">
                  Klicken Sie auf &quot;Demo starten&quot; für das echte Erlebnis
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
