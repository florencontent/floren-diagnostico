"use client";

import { Lightbulb, Zap, Clock, Telescope } from "lucide-react";
import SectionTitle from "../SectionTitle";
import { recommendations } from "../../data/analysis";

const impactColors: Record<string, string> = {
  Alto: "bg-emerald-100 text-emerald-700",
  Medio: "bg-blue-100 text-blue-700",
  Baixo: "bg-gray-100 text-gray-600",
};

const esforcoColors: Record<string, string> = {
  Baixo: "bg-emerald-100 text-emerald-700",
  Medio: "bg-amber-100 text-amber-700",
  Alto: "bg-red-100 text-red-700",
};

export default function RecomendacoesBlock() {
  return (
    <div className="space-y-10">
      <div>
        <div className="flex items-center gap-2 text-blue-600 text-xs font-semibold uppercase tracking-widest mb-2">
          <Lightbulb size={14} />
          Bloco 8
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Recomendacoes Estrategicas</h2>
        <p className="text-gray-500 text-sm max-w-2xl">
          Acoes priorizadas por impacto e esforco. Quick wins, melhorias de medio prazo e visao estrategica de longo prazo.
        </p>
      </div>

      {/* Quick Wins */}
      <section>
        <SectionTitle icon={Zap} title="Quick Wins" subtitle="Implementacao imediata - alto impacto, baixo esforco" />

        <div className="bg-gradient-to-r from-emerald-50 to-emerald-100/30 border border-emerald-200 rounded-xl p-6">
          <div className="space-y-3">
            {recommendations.quickWins.map((item, i) => (
              <div key={i} className="bg-white rounded-lg p-4 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{item.acao}</p>
                    <p className="text-xs text-gray-500 mt-0.5">Metrica esperada: <span className="font-medium text-emerald-700">{item.metrica}</span></p>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <span className={`text-[10px] font-medium px-2 py-1 rounded-full ${impactColors[item.impacto]}`}>
                    Impacto: {item.impacto}
                  </span>
                  <span className={`text-[10px] font-medium px-2 py-1 rounded-full ${esforcoColors[item.esforco]}`}>
                    Esforco: {item.esforco}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Medio prazo */}
      <section>
        <SectionTitle icon={Clock} title="Medio Prazo" subtitle="Implementacao em 1-3 meses" />

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500">#</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500">Acao</th>
                <th className="text-center px-5 py-3 text-xs font-semibold text-gray-500">Impacto</th>
                <th className="text-center px-5 py-3 text-xs font-semibold text-gray-500">Esforco</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500">Metrica</th>
              </tr>
            </thead>
            <tbody>
              {recommendations.medioPrazo.map((item, i) => (
                <tr key={i} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="px-5 py-3 text-gray-400 font-mono">{i + 1}</td>
                  <td className="px-5 py-3 font-medium text-gray-700">{item.acao}</td>
                  <td className="px-5 py-3 text-center">
                    <span className={`text-[10px] font-medium px-2 py-1 rounded-full ${impactColors[item.impacto]}`}>{item.impacto}</span>
                  </td>
                  <td className="px-5 py-3 text-center">
                    <span className={`text-[10px] font-medium px-2 py-1 rounded-full ${esforcoColors[item.esforco]}`}>{item.esforco}</span>
                  </td>
                  <td className="px-5 py-3 text-xs text-gray-500">{item.metrica}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Longo prazo */}
      <section>
        <SectionTitle icon={Telescope} title="Visao Estrategica de Longo Prazo" subtitle="6-12 meses" />

        <div className="grid grid-cols-2 gap-4">
          {recommendations.longoPrazo.map((item, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded bg-[#0a1628] text-white flex items-center justify-center text-xs font-bold">{i + 1}</div>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${impactColors[item.impacto]}`}>Impacto: {item.impacto}</span>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${esforcoColors[item.esforco]}`}>Esforco: {item.esforco}</span>
              </div>
              <p className="text-sm font-semibold text-gray-800">{item.acao}</p>
              <p className="text-xs text-gray-500 mt-1">Metrica: <span className="font-medium">{item.metrica}</span></p>
            </div>
          ))}
        </div>
      </section>

      {/* Resumo executivo */}
      <section>
        <div className="bg-gradient-to-r from-[#0a1628] to-[#1e3a5f] rounded-xl p-8 text-white">
          <h3 className="text-xl font-bold mb-4">Resumo Executivo</h3>
          <div className="grid grid-cols-3 gap-6 mb-6">
            <div className="bg-white/10 rounded-lg p-4">
              <p className="text-3xl font-bold text-emerald-400">R$124k</p>
              <p className="text-xs text-blue-200 mt-1">Faturamento acumulado 6 meses (realista)</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <p className="text-3xl font-bold text-blue-400">5.17x</p>
              <p className="text-xs text-blue-200 mt-1">ROAS do funil (cenario realista)</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <p className="text-3xl font-bold text-amber-400">5</p>
              <p className="text-xs text-blue-200 mt-1">Quick wins para implementar agora</p>
            </div>
          </div>

          <div className="space-y-3 text-sm text-blue-100">
            <p><strong className="text-white">1. O funil e solido.</strong> A estrutura esta correta, o produto e competitivo, o timing de mercado e excepcional. Os gaps sao corrigiveis.</p>
            <p><strong className="text-white">2. O maior gargalo e o no-show (39%).</strong> Resolver isso sozinho pode aumentar fechamentos em 30-40%. E a acao de maior impacto/menor esforco.</p>
            <p><strong className="text-white">3. Falta urgencia no funil.</strong> Nenhum elemento pressiona o lead a decidir agora. Escassez e deadline sao os gaps de narrativa mais criticos.</p>
            <p><strong className="text-white">4. Diversificar canais e vital.</strong> 70% de dependencia em Meta Ads e um risco estrutural. Google Ads + organico devem ser priorizados.</p>
            <p><strong className="text-white">5. O LTV:CAC de 10x e excelente.</strong> Isso significa que ha espaco para investir MAIS em aquisicao, aumentar o trafego e escalar sem comprometer margem.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
