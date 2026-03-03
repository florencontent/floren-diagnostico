"use client";

import { AlertTriangle } from "lucide-react";
import { risks } from "../../data/analysis";

const categoryColors: Record<string, string> = {
  Vendas: "bg-amber-100 text-amber-700",
  Marketing: "bg-indigo-100 text-indigo-700",
  Processo: "bg-blue-100 text-blue-700",
  Produto: "bg-purple-100 text-purple-700",
  Operacao: "bg-gray-100 text-gray-700",
};

export default function RiscosBlock() {
  const sorted = [...risks].sort((a, b) => b.severity * b.probability - a.severity * a.probability);

  return (
    <div className="space-y-10">
      <div>
        <div className="flex items-center gap-2 text-red-600 text-xs font-semibold uppercase tracking-widest mb-2">
          <AlertTriangle size={14} />
          Bloco 7
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Gaps e Riscos Criticos</h2>
        <p className="text-gray-500 text-sm max-w-2xl">
          Os maiores riscos do funil, pontos cegos, vulnerabilidades estruturais e recomendacoes de mitigacao.
        </p>
      </div>

      {/* Matriz de risco visual */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h4 className="text-sm font-semibold text-gray-700 mb-4">Matriz de Risco (Severidade x Probabilidade)</h4>
        <div className="relative h-80 border-l-2 border-b-2 border-gray-300 ml-8 mb-8">
          <span className="absolute -left-8 top-0 text-[10px] text-gray-400 -rotate-90 origin-center">SEVERIDADE</span>
          <span className="absolute bottom-[-24px] right-0 text-[10px] text-gray-400">PROBABILIDADE</span>

          {/* Quadrants */}
          <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
            <div className="bg-amber-50/50 border-r border-b border-gray-200" />
            <div className="bg-red-50/50 border-b border-gray-200" />
            <div className="bg-emerald-50/50 border-r border-gray-200" />
            <div className="bg-amber-50/50" />
          </div>

          {/* Dots */}
          {sorted.map((r, i) => (
            <div
              key={i}
              className="absolute w-8 h-8 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center shadow-lg border-2 border-white cursor-default"
              style={{
                left: `${(r.probability / 10) * 90}%`,
                bottom: `${(r.severity / 10) * 90}%`,
                transform: "translate(-50%, 50%)",
              }}
              title={r.title}
            >
              {i + 1}
            </div>
          ))}
        </div>

        <div className="flex gap-4 text-xs text-gray-500 mt-2">
          {sorted.map((r, i) => (
            <span key={i}><strong className="text-red-600">{i + 1}</strong> = {r.title.slice(0, 25)}...</span>
          ))}
        </div>
      </div>

      {/* Riscos detalhados */}
      <div className="space-y-4">
        {sorted.map((risk, i) => (
          <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className={`h-1 ${
              risk.severity * risk.probability >= 60 ? "bg-red-500" : risk.severity * risk.probability >= 40 ? "bg-amber-500" : "bg-yellow-400"
            }`} />
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0 ${
                    risk.severity * risk.probability >= 60 ? "bg-red-500" : "bg-amber-500"
                  }`}>
                    {i + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-semibold text-gray-900">{risk.title}</h4>
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${categoryColors[risk.category] || "bg-gray-100"}`}>
                        {risk.category}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{risk.description}</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-4">
                  <div className="text-xs text-gray-400">Score</div>
                  <div className={`text-xl font-bold ${
                    risk.severity * risk.probability >= 60 ? "text-red-600" : "text-amber-600"
                  }`}>
                    {risk.severity * risk.probability}
                  </div>
                </div>
              </div>

              <div className="flex gap-6 mb-4">
                <div>
                  <span className="text-[10px] text-gray-500">Severidade</span>
                  <div className="flex gap-0.5 mt-1">
                    {Array.from({ length: 10 }).map((_, j) => (
                      <div key={j} className={`w-3 h-3 rounded-sm ${j < risk.severity ? "bg-red-400" : "bg-gray-200"}`} />
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] text-gray-500">Probabilidade</span>
                  <div className="flex gap-0.5 mt-1">
                    {Array.from({ length: 10 }).map((_, j) => (
                      <div key={j} className={`w-3 h-3 rounded-sm ${j < risk.probability ? "bg-amber-400" : "bg-gray-200"}`} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-xs font-semibold text-blue-800">Recomendacao:</p>
                <p className="text-xs text-blue-700 mt-1">{risk.recommendation}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
