"use client";

import { useState } from "react";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

type PackageOption = "audit" | "build" | "enterprise" | "managed" | "";

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  package: PackageOption;
  message: string;
}

const initialForm: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  package: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          company: form.company,
          email: form.email,
          phone: form.phone,
          package: form.package || undefined,
          message: form.message,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Ein Fehler ist aufgetreten.");
      }

      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut."
      );
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status === "error") setStatus("idle");
  };

  return (
    <section id="kontakt" className="section bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left */}
          <div>
            <span className="inline-block px-3 py-1 text-xs font-semibold text-accent bg-blue-50 rounded-full mb-4 uppercase tracking-wider">
              Kontakt
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-5">
              Lassen Sie uns sprechen
            </h2>
            <p className="text-lg text-gray-500 leading-relaxed mb-8">
              Schreiben Sie mir – ich melde mich innerhalb von 24 Stunden mit
              einer ersten Einschätzung zu Ihrem Use Case.
            </p>

            <div className="space-y-5">
              {[
                {
                  icon: "🔍",
                  title: "AI Readiness Audit (€800)",
                  desc: "Strukturierte Potenzialanalyse, DSGVO- und EU AI Act-Check sowie Ihr persönlicher Automatisierungs-Fahrplan – in einer Woche.",
                },
                {
                  icon: "💬",
                  title: "Schnelle Antwort",
                  desc: "Ich antworte persönlich, innerhalb von 24 Stunden – auch auf Englisch.",
                },
                {
                  icon: "🎯",
                  title: "Ehrliche Einschätzung",
                  desc: "Ich sage Ihnen auch, wenn KI in Ihrem Fall gerade nicht die richtige Lösung ist.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <h3 className="font-semibold text-[#0F172A] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-5 bg-white border border-gray-200 rounded-xl">
              <div className="text-sm text-gray-600">
                <span className="font-semibold text-[#0F172A]">Francesca AI Consulting</span>
                <br />
                <span className="text-gray-400 text-xs">DACH-Region • Remote & Vor-Ort</span>
                <br />
                <a
                  href="mailto:hello@francesca-ai.de"
                  className="text-accent hover:text-blue-600 transition-colors text-sm mt-1 block"
                >
                  hello@francesca-ai.de
                </a>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white rounded-2xl border border-gray-200 p-7 sm:p-8 shadow-sm">
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-5">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-2">
                  Nachricht erhalten!
                </h3>
                <p className="text-gray-500 mb-6 max-w-sm">
                  Vielen Dank für Ihre Anfrage. Ich melde mich innerhalb von 24
                  Stunden mit einer ersten Einschätzung.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-sm text-accent hover:text-blue-600 font-medium transition-colors"
                >
                  Weitere Nachricht senden
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Max Mustermann"
                      className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Unternehmen
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Muster GmbH"
                      className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      E-Mail *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="max@muster.de"
                      className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Telefon (optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+49 89 123456"
                      className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Interessiert an (optional)
                  </label>
                  <select
                    name="package"
                    value={form.package}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all text-gray-700"
                  >
                    <option value="">Paket wählen (optional)</option>
                    <option value="audit">AI Readiness Audit (800–1.500 €)</option>
                    <option value="build">Core Automation Build (3.500–6.000 €)</option>
                    <option value="enterprise">Enterprise Integration (8.000–15.000+ €)</option>
                    <option value="managed">Managed AI Infrastructure (400–1.200 €/Monat)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Ihre Nachricht / Use Case *
                  </label>
                  <textarea
                    name="message"
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Beschreiben Sie kurz, was Sie automatisieren möchten oder welche Fragen Sie haben..."
                    rows={4}
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none"
                  />
                </div>

                {status === "error" && (
                  <div className="flex items-start gap-2.5 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-red-600">{errorMessage}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full flex items-center justify-center gap-2 bg-accent hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl text-sm transition-all shadow-md shadow-blue-500/15 hover:shadow-blue-500/30"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Wird gesendet...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Audit anfragen
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-gray-400">
                  Keine Weitergabe Ihrer Daten. Kein Newsletter ohne Zustimmung.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
