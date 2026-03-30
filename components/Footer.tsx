import Link from "next/link";
import { Zap, Mail, Linkedin, Github } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F172A] text-gray-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg text-white">
                Francesca<span className="text-accent"> AI</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-4 max-w-xs">
              KI-Automatisierungsberatung für den deutschsprachigen Mittelstand.
              Pragmatisch, schnell und messbar.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="mailto:hello@francesca-ai.de"
                className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-colors"
                aria-label="E-Mail"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {[
                { href: "/#leistungen", label: "Leistungen" },
                { href: "/#demo", label: "Demo" },
                { href: "/#ueber-mich", label: "Über mich" },
                { href: "/#kontakt", label: "Kontakt" },
                { href: "/demo", label: "Francesca Demo" },
                { href: "/pipeline", label: "Pipeline (intern)" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Pakete</h4>
            <ul className="space-y-2.5">
              {[
                { label: "AI Pilot", note: "ab 900 €" },
                { label: "AI Operations", note: "ab 2.500 €" },
                { label: "AI Care & Evolve", note: "ab 600 €/Monat" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href="/#leistungen"
                    className="text-sm hover:text-accent transition-colors block"
                  >
                    {item.label}
                    <span className="text-gray-600 ml-2 text-xs">
                      {item.note}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <h4 className="text-white font-semibold text-sm mb-4">
                Anwendungsfälle
              </h4>
              <ul className="space-y-2.5 text-sm">
                {[
                  "Kundenservice-Bot",
                  "E-Mail-Automatisierung",
                  "Dokumentenverarbeitung",
                  "Wissens-Assistent",
                ].map((item) => (
                  <li key={item}>
                    <span className="text-gray-500">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <div>
            © {currentYear} Francesca AI Consulting. Alle Rechte vorbehalten.
          </div>
          <div className="flex items-center gap-4">
            <span>DACH-Region (DE/AT/CH)</span>
            <span>·</span>
            <Link
              href="#"
              className="hover:text-accent transition-colors"
            >
              Impressum
            </Link>
            <span>·</span>
            <Link
              href="#"
              className="hover:text-accent transition-colors"
            >
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
