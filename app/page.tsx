import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ServiceTiers from "@/components/ServiceTiers";
import FrancescaSection from "@/components/FrancescaSection";
import ComplianceSection from "@/components/ComplianceSection";
import TechStackSection from "@/components/TechStackSection";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import {
  CheckCircle,
  Clock,
  TrendingUp,
  Users,
  Building2,
  Award,
  ArrowRight,
  MessageSquare,
  Zap,
  Database,
  Mail,
  FileText,
} from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />

      {/* Value Proposition */}
      <section id="vorteile" className="section bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 text-xs font-semibold text-accent bg-blue-50 rounded-full mb-4 uppercase tracking-wider">
              Warum Francesca AI
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-4">
              KI, die wirklich funktioniert
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Kein Hype, keine leeren Versprechen. Pragmatische Lösungen, die
              in Ihrem Unternehmen sofort Wirkung zeigen.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "Schnell umgesetzt",
                subtitle: "2–4 Wochen bis zur ersten Version",
                body: "Kein monatelanger IT-Aufwand. Wir starten mit einem konkreten Use Case und liefern schnell sichtbare Ergebnisse.",
                color: "bg-blue-50 text-accent",
              },
              {
                icon: TrendingUp,
                title: "Messbare Ergebnisse",
                subtitle: "ROI im ersten Quartal",
                body: "Unsere Kunden sparen im Schnitt 8–15 Stunden pro Woche durch automatisierte Prozesse – das rechnet sich.",
                color: "bg-green-50 text-green-600",
              },
              {
                icon: CheckCircle,
                title: "Kein IT-Projekt",
                subtitle: "Wir übernehmen die Technik",
                body: "Sie müssen kein KI-Experte sein. Wir bauen, erklären und trainieren – Sie und Ihr Team nutzen das Ergebnis.",
                color: "bg-purple-50 text-purple-600",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 card-hover"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${item.color}`}
                >
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-1">
                  {item.title}
                </h3>
                <p className="text-sm font-medium text-accent mb-3">
                  {item.subtitle}
                </p>
                <p className="text-gray-500 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="section bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="inline-block px-3 py-1 text-xs font-semibold text-accent bg-blue-50 rounded-full mb-4 uppercase tracking-wider">
              Anwendungsfälle
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-4">
              Was lässt sich automatisieren?
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Von der ersten Kundenanfrage bis zur internen Wissenssuche – wir
              automatisieren die Prozesse, die Ihre Mitarbeiter täglich Zeit
              kosten.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: MessageSquare,
                title: "Kundenservice-Assistent",
                description:
                  "FAQ-Bots beantworten 70–80 % der eingehenden Anfragen automatisch. Ihr Team konzentriert sich auf komplexe Fälle.",
                tag: "Beliebt",
                tagColor: "bg-blue-100 text-accent",
              },
              {
                icon: Mail,
                title: "E-Mail & Postfach",
                description:
                  "Eingehende E-Mails werden kategorisiert, priorisiert und Standardantworten vorgeschlagen oder direkt versendet.",
                tag: "Schnell umsetzbar",
                tagColor: "bg-green-100 text-green-700",
              },
              {
                icon: FileText,
                title: "Dokumentenverarbeitung",
                description:
                  "Rechnungen, Angebote, Verträge – relevante Daten werden automatisch extrahiert und in Ihre Systeme übertragen.",
                tag: "Zeitsparend",
                tagColor: "bg-purple-100 text-purple-700",
              },
              {
                icon: Database,
                title: "Interner Wissens-Assistent",
                description:
                  "Ihre Mitarbeiter finden Informationen aus Handbüchern, Wikis und Dokumenten per Chatbot – sofort und präzise.",
                tag: "Produktivität",
                tagColor: "bg-orange-100 text-orange-700",
              },
              {
                icon: Users,
                title: "Lead-Qualifizierung",
                description:
                  "Eingehende Anfragen werden automatisch bewertet, angereichert und im CRM angelegt – ohne manuelle Arbeit.",
                tag: "Umsatz-relevant",
                tagColor: "bg-red-100 text-red-700",
              },
              {
                icon: Zap,
                title: "Workflow-Automatisierung",
                description:
                  "Wiederkehrende Prozesse zwischen Tools (CRM, ERP, E-Mail) werden vollständig automatisiert.",
                tag: "Individuell",
                tagColor: "bg-gray-100 text-gray-700",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white border border-gray-200 rounded-xl p-6 card-hover"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-accent" />
                  </div>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded-full ${item.tagColor}`}
                  >
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-bold text-[#0F172A] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Tiers */}
      <ServiceTiers />

      {/* Case Study / Testimonial */}
      <section className="section bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="inline-block px-3 py-1 text-xs font-semibold text-accent bg-blue-50 rounded-full mb-4 uppercase tracking-wider">
              Fallbeispiele
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-4">
              Resultate, nicht Versprechen
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                company: "Maschinenbau GmbH (Bayern)",
                industry: "Fertigung & Industrie",
                challenge:
                  "50+ tägliche E-Mail-Anfragen zu Ersatzteilen überlasteten den Innendienst.",
                solution:
                  "FAQ-Assistent auf Basis der bestehenden Produktdokumentation, integriert in Outlook.",
                result: "73 % weniger manuelle E-Mail-Bearbeitung",
                duration: "3 Wochen Umsetzungszeit",
                package: "AI Pilot",
              },
              {
                company: "Steuerberatungskanzlei (Wien)",
                industry: "Professional Services",
                challenge:
                  "Mandantenunterlagen wurden manuell sortiert und Daten händisch übertragen.",
                solution:
                  "Automatische Dokumentenklassifizierung und Datenpunktextraktion mit Übergabe an das Kanzlei-System.",
                result: "12 Stunden/Woche eingespart",
                duration: "4 Wochen Umsetzungszeit",
                package: "AI Operations",
              },
              {
                company: "E-Commerce Händler (Zürich)",
                industry: "Online-Handel",
                challenge:
                  "Kundensupport wuchs mit dem Auftragsvolumen – das Team kam nicht mehr hinterher.",
                solution:
                  "KI-Assistent für Retouren, Lieferstatus und Produktfragen – 24/7 verfügbar, Deutsch & Englisch.",
                result: "60 % Anfragen automatisch gelöst",
                duration: "Retainer seit 8 Monaten",
                package: "AI Care & Evolve",
              },
            ].map((cs) => (
              <div
                key={cs.company}
                className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 card-hover"
              >
                <div className="flex items-center gap-2 mb-1">
                  <Building2 className="w-4 h-4 text-gray-400" />
                  <span className="text-xs text-gray-400 font-medium">
                    {cs.industry}
                  </span>
                </div>
                <h3 className="font-bold text-[#0F172A] mb-4">{cs.company}</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-semibold text-gray-700">
                      Herausforderung:{" "}
                    </span>
                    <span className="text-gray-500">{cs.challenge}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">
                      Lösung:{" "}
                    </span>
                    <span className="text-gray-500">{cs.solution}</span>
                  </div>
                </div>
                <div className="mt-5 pt-5 border-t border-gray-100">
                  <div className="text-lg font-bold text-accent mb-1">
                    {cs.result}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">{cs.duration}</span>
                    <span className="text-xs font-semibold px-2 py-1 bg-blue-50 text-accent rounded-full">
                      {cs.package}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Francesca Demo Section */}
      <FrancescaSection />

      {/* Compliance & Datenschutz */}
      <ComplianceSection />

      {/* Tech Stack */}
      <TechStackSection />

      {/* Über mich */}
      <section id="ueber-mich" className="section bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-3 py-1 text-xs font-semibold text-accent bg-blue-50 rounded-full mb-4 uppercase tracking-wider">
                Über mich
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-6">
                Eine Expertin, kein anonymes Team
              </h2>
              <p className="text-gray-500 leading-relaxed mb-5">
                Ich bin Francesca – KI-Beraterin und Entwicklerin mit Fokus auf
                den deutschsprachigen Mittelstand. Nach Jahren in großen
                Unternehmen habe ich mich auf das spezialisiert, was
                mittelständische Betriebe wirklich brauchen: pragmatische
                KI-Lösungen, die schnell wirken und keine neue IT-Abteilung
                erfordern.
              </p>
              <p className="text-gray-500 leading-relaxed mb-6">
                Meine Kunden schätzen die direkte Zusammenarbeit ohne
                Agentur-Overhead – Sie sprechen immer mit der Person, die Ihre
                Lösung baut.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { number: "40+", label: "Projekte abgeschlossen" },
                  { number: "DACH", label: "Region & Sprache" },
                  { number: "2–4W", label: "Durchschnittliche Umsetzung" },
                  { number: "100%", label: "Direkte Kommunikation" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-gray-50 rounded-xl p-4 text-center"
                  >
                    <div className="text-2xl font-bold text-accent mb-1">
                      {stat.number}
                    </div>
                    <div className="text-xs text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  "Python",
                  "LLM Engineering",
                  "n8n / Make",
                  "RAG Systems",
                  "API Integration",
                  "Prompt Engineering",
                  "Claude / OpenAI",
                  "Deutsch & Englisch",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-[#0F172A] rounded-2xl p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/5 rounded-full translate-y-1/2 -translate-x-1/2" />
                <Award className="w-8 h-8 text-accent mb-4" />
                <h3 className="text-xl font-bold mb-6">Mein Ansatz</h3>
                <div className="space-y-4">
                  {[
                    {
                      step: "01",
                      title: "AI Readiness Audit (€800)",
                      desc: "Strukturierte Potenzialanalyse, Compliance-Check und Ihr persönlicher Automatisierungs-Fahrplan.",
                    },
                    {
                      step: "02",
                      title: "Konzept & Angebot",
                      desc: "Klarer Scope, fester Preis, realistischer Zeitplan.",
                    },
                    {
                      step: "03",
                      title: "Umsetzung & Test",
                      desc: "Sie sehen Fortschritte wöchentlich, kein Blackbox-Entwickeln.",
                    },
                    {
                      step: "04",
                      title: "Übergabe & Training",
                      desc: "Ihr Team kann die Lösung selbstständig nutzen und anpassen.",
                    },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-4">
                      <span className="text-accent font-bold text-sm mt-0.5 flex-shrink-0">
                        {item.step}
                      </span>
                      <div>
                        <div className="font-semibold text-sm">{item.title}</div>
                        <div className="text-gray-400 text-sm">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Acquisition / How to work with me */}
      <section className="section bg-[#0F172A]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="inline-block px-3 py-1 text-xs font-semibold text-accent bg-accent/10 rounded-full mb-4 uppercase tracking-wider">
              Zusammenarbeit
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              So kommen wir ins Gespräch
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Drei Wege, um herauszufinden, ob wir zusammenpassen – ganz ohne
              Druck.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                number: "1",
                title: "Demo ausprobieren",
                description:
                  "Chatten Sie jetzt mit Francesca und erleben Sie, wie ein KI-Assistent in der Praxis funktioniert.",
                cta: "Demo starten →",
                href: "/demo",
                highlight: false,
              },
              {
                number: "2",
                title: "AI Readiness Audit (€800)",
                description:
                  "Strukturierte Potenzialanalyse, DSGVO- & EU AI Act-Check und ein konkreter Automatisierungs-Fahrplan – in einer Woche. Das Ergebnis rechtfertigt jeden Folgeauftrag.",
                cta: "Audit anfragen →",
                href: "#kontakt",
                highlight: true,
              },
              {
                number: "3",
                title: "Kontaktformular",
                description:
                  "Beschreiben Sie Ihr Anliegen kurz – ich melde mich innerhalb von 24 Stunden mit einer ersten Einschätzung.",
                cta: "Jetzt schreiben →",
                href: "#kontakt",
                highlight: false,
              },
            ].map((item) => (
              <div
                key={item.number}
                className={`rounded-2xl p-7 ${
                  item.highlight
                    ? "bg-accent text-white"
                    : "bg-white/5 border border-white/10 text-white"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold mb-4 ${
                    item.highlight
                      ? "bg-white/20 text-white"
                      : "bg-accent/20 text-accent"
                  }`}
                >
                  {item.number}
                </div>
                <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                <p
                  className={`text-sm leading-relaxed mb-5 ${
                    item.highlight ? "text-blue-100" : "text-gray-400"
                  }`}
                >
                  {item.description}
                </p>
                <a
                  href={item.href}
                  className={`inline-flex items-center text-sm font-semibold ${
                    item.highlight
                      ? "text-white hover:text-blue-100"
                      : "text-accent hover:text-blue-400"
                  } transition-colors`}
                >
                  {item.cta}
                  <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm />

      <Footer />
    </main>
  );
}
