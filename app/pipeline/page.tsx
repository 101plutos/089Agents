"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Plus,
  X,
  Lock,
  Eye,
  EyeOff,
  Building2,
  Mail,
  Phone,
  Euro,
  FileText,
  ChevronRight,
  Zap,
  Trash2,
} from "lucide-react";
import { PipelineClient, PipelineStage } from "@/lib/types";

const PIPELINE_STAGES: PipelineStage[] = [
  "Prospect",
  "Discovery Call",
  "Audit Delivered",
  "Proposal Sent",
  "Pilot Active",
  "Retainer",
];

const STAGE_COLORS: Record<PipelineStage, string> = {
  Prospect: "bg-gray-100 border-gray-300",
  "Discovery Call": "bg-blue-50 border-blue-200",
  "Audit Delivered": "bg-indigo-50 border-indigo-200",
  "Proposal Sent": "bg-yellow-50 border-yellow-200",
  "Pilot Active": "bg-orange-50 border-orange-200",
  Retainer: "bg-green-50 border-green-200",
};

const STAGE_HEADER_COLORS: Record<PipelineStage, string> = {
  Prospect: "bg-gray-500",
  "Discovery Call": "bg-blue-500",
  "Audit Delivered": "bg-indigo-500",
  "Proposal Sent": "bg-yellow-500",
  "Pilot Active": "bg-orange-500",
  Retainer: "bg-green-500",
};

const PACKAGE_COLORS: Record<string, string> = {
  "AI Readiness Audit": "bg-blue-100 text-blue-700",
  "Core Automation Build": "bg-purple-100 text-purple-700",
  "Enterprise Integration": "bg-rose-100 text-rose-700",
  "Managed AI Infrastructure": "bg-green-100 text-green-700",
};

const SAMPLE_CLIENTS: PipelineClient[] = [
  {
    id: "c1",
    company: "Müller Maschinenbau GmbH",
    contact: "Thomas Müller",
    email: "t.mueller@mueller-mb.de",
    package: "AI Readiness Audit",
    value: 1000,
    stage: "Discovery Call",
    notes:
      "Interesse an E-Mail-Automatisierung & DATEV-Sync. Fertigung, 45 Mitarbeiter. Audit-Termin am 12.04.",
    createdAt: "2026-03-15T09:00:00Z",
  },
  {
    id: "c2",
    company: "Steuerberatung Huber",
    contact: "Andrea Huber",
    email: "huber@stb-huber.at",
    package: "Core Automation Build",
    value: 4500,
    stage: "Proposal Sent",
    notes:
      "Audit abgeschlossen. Dokumenten-Pipeline für Mandantenakten. Angebot versendet am 20.03.",
    createdAt: "2026-03-10T14:00:00Z",
  },
  {
    id: "c3",
    company: "SwissShop AG",
    contact: "Lukas Bernhard",
    email: "l.bernhard@swissshop.ch",
    package: "Managed AI Infrastructure",
    value: 800,
    stage: "Retainer",
    notes:
      "Kundensupport-Bot live seit Jan 2026. Hetzner-Hosting aktiv. Monatliches Check-in läuft gut.",
    createdAt: "2026-01-01T10:00:00Z",
  },
  {
    id: "c4",
    company: "Bäckerei Schneider KG",
    contact: "Maria Schneider",
    email: "maria@baeckerei-schneider.de",
    package: "AI Readiness Audit",
    value: 800,
    stage: "Prospect",
    notes:
      "Francesca-Demo-Anfrage. Will Bestellungsverwaltung automatisieren. Noch kein Audit geplant.",
    createdAt: "2026-03-28T16:00:00Z",
  },
  {
    id: "c5",
    company: "Logistik Zentrum Rhein GmbH",
    contact: "Stefan Braun",
    email: "s.braun@lzr.de",
    package: "Core Automation Build",
    value: 5500,
    stage: "Pilot Active",
    notes:
      "Pilot-Phase: Frachtdokumenten-Extraktion auf Hetzner. Live seit 01.04., erste Ergebnisse positiv.",
    createdAt: "2026-03-01T08:00:00Z",
  },
  {
    id: "c6",
    company: "Gastronomie Gruppe Rhein",
    contact: "Klaus Weber",
    email: "k.weber@ggr.de",
    package: "AI Readiness Audit",
    value: 1200,
    stage: "Audit Delivered",
    notes:
      "Audit abgeliefert 28.03. Empfehlung: Reservierungsbot + Lieferantenrechnungen. Warten auf Entscheidung.",
    createdAt: "2026-03-20T11:00:00Z",
  },
];

const STORAGE_KEY = "francesca_pipeline_clients";
const PASSWORD = "admin123";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
  }).format(value);
}

interface AddClientModalProps {
  onAdd: (client: PipelineClient) => void;
  onClose: () => void;
}

function AddClientModal({ onAdd, onClose }: AddClientModalProps) {
  const [form, setForm] = useState({
    company: "",
    contact: "",
    email: "",
    package: "AI Readiness Audit" as PipelineClient["package"],
    value: "",
    stage: "Prospect" as PipelineStage,
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.company || !form.contact || !form.email) return;

    const newClient: PipelineClient = {
      id: `c${Date.now()}`,
      company: form.company,
      contact: form.contact,
      email: form.email,
      package: form.package,
      value: parseInt(form.value) || 0,
      stage: form.stage,
      notes: form.notes,
      createdAt: new Date().toISOString(),
    };
    onAdd(newClient);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-bold text-[#0F172A]">Neuen Lead hinzufügen</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Unternehmen *
              </label>
              <input
                type="text"
                required
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="Müller GmbH"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Ansprechpartner *
              </label>
              <input
                type="text"
                required
                value={form.contact}
                onChange={(e) => setForm({ ...form, contact: e.target.value })}
                placeholder="Max Mustermann"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                E-Mail *
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="max@unternehmen.de"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Wert (EUR)
              </label>
              <input
                type="number"
                value={form.value}
                onChange={(e) => setForm({ ...form, value: e.target.value })}
                placeholder="1500"
                min="0"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Paket
              </label>
              <select
                value={form.package}
                onChange={(e) =>
                  setForm({
                    ...form,
                    package: e.target.value as PipelineClient["package"],
                  })
                }
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="AI Readiness Audit">AI Readiness Audit</option>
                <option value="Core Automation Build">Core Automation Build</option>
                <option value="Enterprise Integration">Enterprise Integration</option>
                <option value="Managed AI Infrastructure">Managed AI Infrastructure</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Stage
              </label>
              <select
                value={form.stage}
                onChange={(e) =>
                  setForm({ ...form, stage: e.target.value as PipelineStage })
                }
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              >
                {PIPELINE_STAGES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Notizen
            </label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Use Case, nächste Schritte, Besonderheiten..."
              rows={3}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-none"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 px-4 border border-gray-200 text-gray-600 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              Abbrechen
            </button>
            <button
              type="submit"
              className="flex-1 py-2 px-4 bg-accent text-white text-sm font-semibold rounded-lg hover:bg-blue-600 transition-colors"
            >
              Lead hinzufügen
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface ClientCardProps {
  client: PipelineClient;
  onStageChange: (id: string, stage: PipelineStage) => void;
  onDelete: (id: string) => void;
}

function ClientCard({ client, onStageChange, onDelete }: ClientCardProps) {
  const [expanded, setExpanded] = useState(false);
  const currentIndex = PIPELINE_STAGES.indexOf(client.stage);
  const canAdvance = currentIndex < PIPELINE_STAGES.length - 1;

  return (
    <div className={`pipeline-card border rounded-xl p-4 mb-3 ${STAGE_COLORS[client.stage]}`}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-[#0F172A] text-sm truncate">
            {client.company}
          </h4>
          <p className="text-xs text-gray-500">{client.contact}</p>
        </div>
        <button
          onClick={() => onDelete(client.id)}
          className="ml-2 w-6 h-6 flex items-center justify-center text-gray-300 hover:text-red-400 transition-colors flex-shrink-0"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex items-center justify-between mb-3">
        <span
          className={`text-xs font-semibold px-2 py-0.5 rounded-full ${PACKAGE_COLORS[client.package]}`}
        >
          {client.package}
        </span>
        <span className="text-sm font-bold text-[#0F172A]">
          {formatCurrency(client.value)}
        </span>
      </div>

      <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
        <Mail className="w-3 h-3" />
        <span className="truncate">{client.email}</span>
      </div>

      {expanded && client.notes && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <div className="flex items-start gap-1.5">
            <FileText className="w-3 h-3 text-gray-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-gray-600 leading-relaxed">
              {client.notes}
            </p>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200">
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-xs text-gray-400 hover:text-accent transition-colors"
        >
          {expanded ? "Weniger" : "Details"}
        </button>
        {canAdvance && (
          <button
            onClick={() =>
              onStageChange(client.id, PIPELINE_STAGES[currentIndex + 1])
            }
            className="flex items-center gap-1 text-xs font-semibold text-accent hover:text-blue-700 transition-colors"
          >
            Weiter
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        )}
        {!canAdvance && (
          <span className="text-xs font-semibold text-green-600">
            Abgeschlossen
          </span>
        )}
      </div>
    </div>
  );
}

export default function PipelinePage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [clients, setClients] = useState<PipelineClient[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    if (isAuthenticated) {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          setClients(JSON.parse(stored));
        } else {
          setClients(SAMPLE_CLIENTS);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_CLIENTS));
        }
      } catch {
        setClients(SAMPLE_CLIENTS);
      }
    }
  }, [isAuthenticated]);

  // Save to localStorage on change
  useEffect(() => {
    if (isAuthenticated && clients.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
    }
  }, [clients, isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === PASSWORD) {
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Falsches Passwort. Bitte versuchen Sie es erneut.");
    }
  };

  const handleStageChange = (id: string, newStage: PipelineStage) => {
    setClients((prev) =>
      prev.map((c) => (c.id === id ? { ...c, stage: newStage } : c))
    );
  };

  const handleDeleteClient = (id: string) => {
    if (confirm("Lead wirklich löschen?")) {
      setClients((prev) => prev.filter((c) => c.id !== id));
    }
  };

  const handleAddClient = (client: PipelineClient) => {
    setClients((prev) => [...prev, client]);
  };

  const getClientsForStage = (stage: PipelineStage) =>
    clients.filter((c) => c.stage === stage);

  const getTotalValue = () => clients.reduce((sum, c) => sum + c.value, 0);

  const getActiveValue = () =>
    clients
      .filter((c) => c.stage === "Pilot Active" || c.stage === "Retainer")
      .reduce((sum, c) => sum + c.value, 0);

  // Login screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 w-full max-w-sm p-8">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-[#0F172A] rounded-xl flex items-center justify-center mx-auto mb-4">
              <Zap className="w-6 h-6 text-accent" />
            </div>
            <h1 className="text-xl font-bold text-[#0F172A]">Pipeline Tracker</h1>
            <p className="text-sm text-gray-500 mt-1">
              Nur für interne Verwendung
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                Passwort
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2">
                  <Lock className="w-4 h-4 text-gray-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Passwort eingeben"
                  className="w-full border border-gray-200 rounded-lg pl-10 pr-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {error && (
                <p className="text-xs text-red-500 mt-1.5">{error}</p>
              )}
            </div>
            <button
              type="submit"
              className="w-full bg-accent hover:bg-blue-600 text-white font-semibold py-2.5 rounded-lg text-sm transition-colors"
            >
              Einloggen
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="text-xs text-gray-400 hover:text-accent transition-colors"
            >
              ← Zurück zur Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Pipeline board
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-accent transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Website</span>
            </Link>
            <div className="h-4 w-px bg-gray-200 hidden sm:block" />
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-[#0F172A] rounded-lg flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-accent" />
              </div>
              <span className="font-bold text-[#0F172A] text-sm">
                Pipeline Tracker
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {/* Stats */}
            <div className="hidden sm:flex items-center gap-4 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5" />
                <span>{clients.length} Leads</span>
              </div>
              <div className="flex items-center gap-1">
                <Euro className="w-3.5 h-3.5" />
                <span>Pipeline: {formatCurrency(getTotalValue())}</span>
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <Phone className="w-3.5 h-3.5" />
                <span>Aktiv: {formatCurrency(getActiveValue())}</span>
              </div>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1.5 text-sm font-semibold bg-accent hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Lead hinzufügen</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile stats */}
      <div className="sm:hidden bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-4 text-xs text-gray-600">
        <span>{clients.length} Leads</span>
        <span>Pipeline: {formatCurrency(getTotalValue())}</span>
        <span className="text-green-600">Aktiv: {formatCurrency(getActiveValue())}</span>
      </div>

      {/* Kanban Board */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {PIPELINE_STAGES.map((stage) => {
            const stageClients = getClientsForStage(stage);
            const stageValue = stageClients.reduce((s, c) => s + c.value, 0);

            return (
              <div key={stage} className="flex flex-col">
                {/* Column Header */}
                <div className="flex items-center justify-between mb-3 px-1">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-2 h-2 rounded-full ${STAGE_HEADER_COLORS[stage]}`}
                    />
                    <span className="font-semibold text-sm text-[#0F172A]">
                      {stage}
                    </span>
                    <span className="text-xs font-medium bg-gray-200 text-gray-600 rounded-full px-1.5 py-0.5">
                      {stageClients.length}
                    </span>
                  </div>
                  {stageValue > 0 && (
                    <span className="text-xs text-gray-400 font-medium">
                      {formatCurrency(stageValue)}
                    </span>
                  )}
                </div>

                {/* Cards */}
                <div className="min-h-[200px]">
                  {stageClients.map((client) => (
                    <ClientCard
                      key={client.id}
                      client={client}
                      onStageChange={handleStageChange}
                      onDelete={handleDeleteClient}
                    />
                  ))}
                  {stageClients.length === 0 && (
                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center">
                      <p className="text-xs text-gray-400">Keine Leads</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <AddClientModal
          onAdd={handleAddClient}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  );
}
