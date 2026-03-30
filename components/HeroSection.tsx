import Link from "next/link";
import { ArrowRight, Play, CheckCircle } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-hero-pattern overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/3 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(59,130,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.3) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent/10 border border-accent/20 rounded-full mb-8 animate-fade-in">
            <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
            <span className="text-accent text-xs font-semibold tracking-wider uppercase">
              KI-Automatisierung für den Mittelstand
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-slide-up">
            KI-Automatisierung
            <br />
            <span className="gradient-text">für den Mittelstand</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-4 max-w-2xl">
            Pragmatische KI-Assistenten und Workflows – ohne großes IT-Projekt.
          </p>
          <p className="text-base text-gray-400 leading-relaxed mb-10 max-w-xl">
            Für DACH-Unternehmen, die ihre wiederkehrenden Prozesse
            automatisieren wollen – messbar, schnell und ohne Vendor-Lock-in.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link
              href="/demo"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-accent hover:bg-blue-600 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5"
            >
              <Play className="w-4 h-4" />
              Demo starten
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#kontakt"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-white/30 text-white font-semibold rounded-xl transition-all"
            >
              Kostenlose Erstberatung
            </Link>
          </div>

          {/* Trust signals */}
          <div className="flex flex-wrap gap-4 sm:gap-6">
            {[
              "Kein IT-Projekt nötig",
              "Umsetzung in 2–4 Wochen",
              "Festpreis-Angebote",
              "DACH-Region & Deutsch",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                <span className="text-gray-300 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Floating stats card */}
        <div className="absolute bottom-16 right-6 hidden xl:block">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 text-white w-56">
            <div className="text-xs text-gray-400 mb-3 font-medium uppercase tracking-wider">
              Typische Ergebnisse
            </div>
            <div className="space-y-3">
              <div>
                <div className="text-2xl font-bold text-accent">70–80%</div>
                <div className="text-xs text-gray-400">
                  weniger manuelle Anfragen
                </div>
              </div>
              <div className="h-px bg-white/10" />
              <div>
                <div className="text-2xl font-bold text-white">8–15h</div>
                <div className="text-xs text-gray-400">
                  Ersparnis pro Woche
                </div>
              </div>
              <div className="h-px bg-white/10" />
              <div>
                <div className="text-2xl font-bold text-green-400">ab 900€</div>
                <div className="text-xs text-gray-400">Einstiegspreis</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500">
        <span className="text-xs">Mehr erfahren</span>
        <div className="w-5 h-8 border border-gray-600 rounded-full flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 bg-gray-500 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
