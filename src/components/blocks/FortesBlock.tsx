"use client";

import { Zap } from "lucide-react";
import { strengths } from "../../data/analysis";

const categoryColors: Record<string, string> = {
  Mercado: "bg-purple-100 text-purple-700",
  Produto: "bg-blue-100 text-blue-700",
  Financeiro: "bg-emerald-100 text-emerald-700",
  Vendas: "bg-amber-100 text-amber-700",
  Marketing: "bg-indigo-100 text-indigo-700",
};

export default function FortesBlock() {
  return (
    <div className="space-y-10">
      <div>
        <div className="flex items-center gap-2 text-blue-600 text-xs font-semibold uppercase tracking-widest mb-2">
          <Zap size={14} />
          Bloco 6
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Pontos Fortes</h2>
        <p className="text-gray-500 text-sm max-w-2xl">
          Vantagens competitivas reais, timing de mercado e alavancas de crescimento que devem ser aceleradas.
        </p>
      </div>

      {/* Score geral */}
      <div className="bg-gradient-to-r from-[#0a1628] to-[#1e3a5f] rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-blue-300 uppercase tracking-widest">Score Geral do Funil</p>
            <p className="text-4xl font-bold mt-1">7.8<span className="text-lg text-blue-300">/10</span></p>
            <p className="text-sm text-blue-200 mt-2">Funil bem estruturado com gaps corrigiveis. Potencial de melhoria significativo com ajustes pontuais.</p>
          </div>
          <div className="flex gap-2">
            {["Produto", "Mercado", "Timing"].map((label, i) => (
              <div key={i} className="bg-white/10 rounded-lg px-4 py-3 text-center">
                <p className="text-xl font-bold">{[9, 8, 10][i]}</p>
                <p className="text-[10px] text-blue-300">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pontos fortes */}
      <div className="space-y-4">
        {strengths.map((s, i) => (
          <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  {i + 1}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-base font-semibold text-gray-900">{s.title}</h4>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${categoryColors[s.category] || "bg-gray-100 text-gray-600"}`}>
                      {s.category}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{s.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0 ml-4">
                <span className="text-xs text-gray-400">Impacto</span>
                <div className="flex gap-0.5">
                  {Array.from({ length: 10 }).map((_, j) => (
                    <div key={j} className={`w-2.5 h-2.5 rounded-sm ${j < s.impact ? "bg-emerald-500" : "bg-gray-200"}`} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Alavancas */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
        <h4 className="text-sm font-semibold text-emerald-800 mb-3">Alavancas de Crescimento Subexploradas</h4>
        <div className="grid grid-cols-2 gap-4">
          {[
            { alavanca: "Programa de indicacao", descricao: "Clientes satisfeitos indicando outros profissionais. CAC zero." },
            { alavanca: "Upsell de servicos adicionais", descricao: "Google Ads, landing pages extras, campanhas sazonais como add-ons." },
            { alavanca: "Conteudo organico (YouTube)", descricao: "Videos educativos para donos de clinica. Gera autoridade e leads quentes." },
            { alavanca: "Parcerias com fornecedores odonto", descricao: "Labs de protese, fornecedores de implante podem indicar a Floren." },
          ].map((a, i) => (
            <div key={i} className="bg-white rounded-lg p-4">
              <p className="text-sm font-semibold text-gray-800">{a.alavanca}</p>
              <p className="text-xs text-gray-500 mt-1">{a.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
