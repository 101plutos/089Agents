"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Lock, Eye, EyeOff, ArrowLeft, TrendingUp, Euro, AlertTriangle } from "lucide-react";

const PASSWORD = "admin123";
const STORAGE_KEY = "francesca_revenue_scenario";

interface MonthRow {
  month: string;
  audits: number;
  builds: number;
  retainers: number;
  revenue: number;
  cumulative: number;
  capacity: number;
}

const CONSERVATIVE: MonthRow[] = [
  { month: "M1",  audits: 1, builds: 0, retainers: 0, revenue: 1000,  cumulative: 1000,  capacity: 3  },
  { month: "M2",  audits: 2, builds: 1, retainers: 0, revenue: 6000,  cumulative: 7000,  capacity: 18 },
  { month: "M3",  audits: 1, builds: 1, retainers: 0, revenue: 5000,  cumulative: 12000, capacity: 15 },
  { month: "M4",  audits: 2, builds: 1, retainers: 1, revenue: 6500,  cumulative: 18500, capacity: 19 },
  { month: "M5",  audits: 1, builds: 1, retainers: 1, revenue: 5500,  cumulative: 24000, capacity: 16 },
  { month: "M6",  audits: 2, builds: 1, retainers: 1, revenue: 6500,  cumulative: 30500, capacity: 19 },
  { month: "M7",  audits: 1, builds: 1, retainers: 2, revenue: 6000,  cumulative: 36500, capacity: 17 },
  { month: "M8",  audits: 2, builds: 1, retainers: 2, revenue: 7000,  cumulative: 43500, capacity: 20 },
  { month: "M9",  audits: 1, builds: 1, retainers: 2, revenue: 6000,  cumulative: 49500, capacity: 17 },
  { month: "M10", audits: 2, builds: 1, retainers: 3, revenue: 7500,  cumulative: 57000, capacity: 21 },
  { month: "M11", audits: 1, builds: 1, retainers: 3, revenue: 6500,  cumulative: 63500, capacity: 18 },
  { month: "M12", audits: 1, builds: 1, retainers: 3, revenue: 6500,  cumulative: 70000, capacity: 18 },
];

const OPTIMISTIC: MonthRow[] = [
  { month: "M1",  audits: 2, builds: 0, retainers: 0, revenue: 2000,  cumulative: 2000,  capacity: 6  },
  { month: "M2",  audits: 2, builds: 1, retainers: 0, revenue: 6000,  cumulative: 8000,  capacity: 18 },
  { month: "M3",  audits: 2, builds: 1, retainers: 1, revenue: 6500,  cumulative: 14500, capacity: 19 },
  { month: "M4",  audits: 1, builds: 2, retainers: 2, revenue: 10000, cumulative: 24500, capacity: 29 },
  { month: "M5",  audits: 2, builds: 1, retainers: 3, revenue: 7500,  cumulative: 32000, capacity: 21 },
  { month: "M6",  audits: 1, builds: 1, retainers: 4, revenue: 7000,  cumulative: 39000, capacity: 19 },
  { month: "M7",  audits: 2, builds: 1, retainers: 5, revenue: 8500,  cumulative: 47500, capacity: 23 },
  { month: "M8",  audits: 1, builds: 1, retainers: 6, revenue: 8000,  cumulative: 55500, capacity: 21 },
  { month: "M9",  audits: 2, builds: 1, retainers: 7, revenue: 9500,  cumulative: 65000, capacity: 25 },
  { month: "M10", audits: 1, builds: 1, retainers: 7, revenue: 8500,  cumulative: 73500, capacity: 22 },
  { month: "M11", audits: 2, builds: 1, retainers: 8, revenue: 10000, cumulative: 83500, capacity: 26 },
  { month: "M12", audits: 1, builds: 1, retainers: 9, revenue: 9500,  cumulative: 93000, capacity: 24 },
];

function formatEUR(n: number) {
  return new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", minimumFractionDigits: 0 }).format(n);
}

function ScenarioTable({ rows }: { rows: MonthRow[] }) {
  const lastRow = rows[rows.length - 1];
  const maxCapMonth = rows.reduce((a, b) => (b.capacity > a.capacity ? b : a), rows[0]);

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#0F172A] text-white text-xs">
            <th className="text-left px-4 py-3 font-semibold">Monat</th>
            <th className="text-center px-3 py-3 font-semibold">Audits</th>
            <th className="text-center px-3 py-3 font-semibold">Builds</th>
            <th className="text-center px-3 py-3 font-semibold">Retainer</th>
            <th className="text-right px-4 py-3 font-semibold">Monatserlös</th>
            <th className="text-right px-4 py-3 font-semibold">Kumulativ</th>
            <th className="text-center px-4 py-3 font-semibold">Kapazität</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.month}
              className={`border-t border-gray-100 transition-colors ${
                row.capacity > 50
                  ? "bg-red-50"
                  : row.capacity > 40
                  ? "bg-yellow-50"
                  : i % 2 === 0
                  ? "bg-white"
                  : "bg-gray-50/50"
              }`}
            >
              <td className="px-4 py-2.5 font-semibold text-[#0F172A]">{row.month}</td>
              <td className="text-center px-3 py-2.5 text-gray-600">{row.audits}</td>
              <td className="text-center px-3 py-2.5 text-gray-600">{row.builds}</td>
              <td className="text-center px-3 py-2.5 text-gray-600">{row.retainers}</td>
              <td className="text-right px-4 py-2.5 font-semibold text-[#0F172A]">
                {formatEUR(row.revenue)}
              </td>
              <td className="text-right px-4 py-2.5 text-gray-500">{formatEUR(row.cumulative)}</td>
              <td className="text-center px-4 py-2.5">
                <span
                  className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${
                    row.capacity > 50
                      ? "bg-red-100 text-red-700"
                      : row.capacity > 40
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {row.capacity > 40 && <AlertTriangle className="w-3 h-3" />}
                  {row.capacity}h
                </span>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t-2 border-gray-200 bg-gray-50 font-bold">
            <td className="px-4 py-3 text-[#0F172A]">Total / Peak</td>
            <td className="text-center px-3 py-3 text-gray-600">
              {rows.reduce((s, r) => s + r.audits, 0)}
            </td>
            <td className="text-center px-3 py-3 text-gray-600">
              {rows.reduce((s, r) => s + r.builds, 0)}
            </td>
            <td className="text-center px-3 py-3 text-gray-600">
              {lastRow.retainers} aktiv
            </td>
            <td className="text-right px-4 py-3 text-accent">{formatEUR(lastRow.revenue)} MRR</td>
            <td className="text-right px-4 py-3 text-[#0F172A]">{formatEUR(lastRow.cumulative)}</td>
            <td className="text-center px-4 py-3">
              <span className="text-yellow-700 text-xs">Peak: {maxCapMonth.capacity}h ({maxCapMonth.month})</span>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default function RevenuePage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState(false);
  const [activeTab, setActiveTab] = useState<"conservative" | "optimistic">("conservative");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "conservative" || saved === "optimistic") setActiveTab(saved);
  }, []);

  const handleTab = (tab: "conservative" | "optimistic") => {
    setActiveTab(tab);
    localStorage.setItem(STORAGE_KEY, tab);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === PASSWORD) {
      setAuthed(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  if (!authed) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 w-full max-w-sm">
          <div className="flex items-center justify-center w-12 h-12 bg-[#0F172A] rounded-xl mb-6 mx-auto">
            <Lock className="w-6 h-6 text-accent" />
          </div>
          <h1 className="text-xl font-bold text-[#0F172A] text-center mb-1">Revenue Projections</h1>
          <p className="text-sm text-gray-400 text-center mb-6">Intern · Passwort erforderlich</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(false); }}
                placeholder="Passwort"
                className={`w-full border rounded-lg px-4 py-2.5 text-sm pr-10 focus:outline-none focus:ring-2 focus:ring-accent ${
                  error ? "border-red-300 bg-red-50" : "border-gray-200"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {error && <p className="text-xs text-red-500">Falsches Passwort.</p>}
            <button
              type="submit"
              className="w-full bg-accent hover:bg-blue-600 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
            >
              Einloggen
            </button>
          </form>
          <div className="mt-4 text-center">
            <Link href="/" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">
              ← Zurück zur Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const rows = activeTab === "conservative" ? CONSERVATIVE : OPTIMISTIC;
  const lastRow = rows[rows.length - 1];

  const metrics = [
    { label: "Jahres-MRR (M12)", value: formatEUR(lastRow.revenue), icon: TrendingUp, color: "text-accent" },
    { label: "12-Monats-Umsatz", value: formatEUR(lastRow.cumulative), icon: Euro, color: "text-green-600" },
    {
      label: "Aktive Retainer (M12)",
      value: `${lastRow.retainers} × ${activeTab === "conservative" ? "~€500" : "~€700"}`,
      icon: TrendingUp,
      color: "text-purple-600",
    },
    {
      label: "Kapazitäts-Warnung",
      value: activeTab === "conservative" ? "Keine (max 21h)" : "M4 (29h) — überwachen",
      icon: AlertTriangle,
      color: activeTab === "optimistic" ? "text-yellow-600" : "text-green-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#0F172A] text-white px-6 py-5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/pipeline"
              className="flex items-center gap-1.5 text-gray-400 hover:text-white text-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Pipeline
            </Link>
            <span className="text-gray-600">·</span>
            <h1 className="text-lg font-bold">Revenue Projections</h1>
            <span className="text-xs bg-accent/20 text-accent px-2 py-0.5 rounded-full font-semibold">
              Intern
            </span>
          </div>
          <Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">
            ← Website
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Scenario tabs */}
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => handleTab("conservative")}
            className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
              activeTab === "conservative"
                ? "bg-[#0F172A] text-white shadow-md"
                : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
            }`}
          >
            Szenario A — Konservativ
          </button>
          <button
            onClick={() => handleTab("optimistic")}
            className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
              activeTab === "optimistic"
                ? "bg-[#0F172A] text-white shadow-md"
                : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
            }`}
          >
            Szenario B — Optimistisch
          </button>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-500 mb-6">
          {activeTab === "conservative"
            ? "Projekt-schwer, geringe Retainer-Konvertierung (25%). Kein Kapazitätsproblem. Konservatives Wachstum."
            : "Retainer-schwer, hohe Konvertierung (80%). Starkes MRR-Wachstum. M4 nahe Kapazitätsgrenze – überwachen."}
        </p>

        {/* Key metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {metrics.map((m) => (
            <div key={m.label} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
              <div className="text-xs text-gray-400 mb-1">{m.label}</div>
              <div className={`text-lg font-bold ${m.color}`}>{m.value}</div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="mb-6">
          <ScenarioTable rows={rows} />
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-green-100 border border-green-200" />
            Kapazität OK (&lt;40h)
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-yellow-100 border border-yellow-200" />
            Warnung (40–50h)
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-red-100 border border-red-200" />
            Kritisch (&gt;50h)
          </div>
          <span className="ml-auto">Annahmen: Audit €1.000, Build €4.000, Retainer €500/Monat · Kapazität: max 64h/Monat</span>
        </div>
      </div>
    </div>
  );
}
