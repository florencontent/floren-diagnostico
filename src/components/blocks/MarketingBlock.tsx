"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import SectionTitle from "../SectionTitle";
import MetricCard from "../MetricCard";
import { Megaphone, Filter, LayoutGrid, AlertCircle } from "lucide-react";
import { marketingAnalysis } from "../../data/analysis";

const COLORS = ["#2563eb", "#60a5fa", "#d1d5db"];

export default function MarketingBlock() {
  return (
    <div className="space-y-10">
      <div>
        <div className="flex items-center gap-2 text-blue-600 text-xs font-semibold uppercase tracking-widest mb-2">
          <Megaphone size={14} />
          Bloco 3
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Marketing e Trafego</h2>
        <p className="text-gray-500 text-sm max-w-2xl">
          Estrategia de aquisicao, dependencia de canais, qualidade de leads e friccao do formulario.
        </p>
      </div>

      {/* Dependencia de canais */}
      <section>
        <SectionTitle icon={Megaphone} title="Dependencia de Canais" subtitle="Distribuicao atual de aquisicao" />

        <div className="grid grid-cols-3 gap-4 mb-6">
          {marketingAnalysis.canaisDependencia.map((c) => (
            <MetricCard
              key={c.canal}
              label={c.canal}
              value={`${c.percentual}%`}
              subtitle={`Risco: ${c.risco}`}
              accent={c.risco === "Alto" ? "red" : c.risco === "Medio" ? "yellow" : "green"}
            />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h4 className="text-sm font-semibold text-gray-700 mb-4">Distribuicao Atual</h4>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={marketingAnalysis.canaisDependencia}
                    dataKey="percentual"
                    nameKey="canal"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    innerRadius={50}
                    strokeWidth={2}
                    label={({ canal, percentual }) => `${canal}: ${percentual}%`}
                  >
                    {marketingAnalysis.canaisDependencia.map((_, i) => (
                      <Cell key={i} fill={COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h4 className="text-sm font-semibold text-gray-700 mb-4">Riscos da Concentracao</h4>
            <div className="space-y-4">
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <p className="text-xs font-semibold text-red-800">70% em Meta Ads = Risco Alto</p>
                <p className="text-xs text-red-700 mt-1">
                  Se a conta for bloqueada, o CPM subir drasticamente ou o algoritmo mudar, 70% da aquisicao para.
                </p>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-xs font-semibold text-blue-800">Recomendacao: Regra 50-30-20</p>
                <p className="text-xs text-blue-700 mt-1">
                  Meta 50% | Google 30% | Organico + Indicacao 20%. Diversificar gradualmente em 6 meses.
                </p>
              </div>
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                <p className="text-xs font-semibold text-emerald-800">Canal inexplorado: LinkedIn</p>
                <p className="text-xs text-emerald-700 mt-1">
                  Donos de clinicas com faturamento 50k+ estao no LinkedIn. CPL mais alto, mas lead muito mais qualificado.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mix de anuncios */}
      <section>
        <SectionTitle icon={LayoutGrid} title="Mix de Anuncios" subtitle="Distribuicao ideal vs atual por tipo de criativo" />

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={marketingAnalysis.mixAnuncios} margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="tipo" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="atual" name="Atual" fill="#94a3b8" radius={[4, 4, 0, 0]} barSize={30} />
                <Bar dataKey="percentualIdeal" name="Ideal" fill="#2563eb" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 text-xs text-gray-500">
            <p><strong>Gap principal:</strong> Retargeting esta em 5% quando deveria estar em 10%. Leads que visitaram a LP e nao converteram nao estao sendo reimpactados. Isso e dinheiro na mesa.</p>
            <p className="mt-2"><strong>Educativo sub-representado:</strong> Conteudo educativo (15% vs 20% ideal) e o que mais constroi autoridade e reduz objecao na reuniao. Ex: posts/videos sobre &quot;por que leads nao convertem&quot;, &quot;impacto do tempo de resposta&quot;.</p>
          </div>
        </div>
      </section>

      {/* Formulario */}
      <section>
        <SectionTitle icon={Filter} title="Friccao do Formulario" subtitle="Analise dos 8 campos de qualificacao" />

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h4 className="text-sm font-semibold text-gray-700 mb-4">Atual vs Ideal</h4>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-500">Campos atuais</span>
                  <span className="font-bold text-red-600">{marketingAnalysis.formularioFriccao.campos}</span>
                </div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-500">Campos ideais</span>
                  <span className="font-bold text-emerald-600">{marketingAnalysis.formularioFriccao.camposIdeal}</span>
                </div>
              </div>

              <div>
                <p className="text-xs text-gray-500 mb-2">Taxa de abandono estimada</p>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <div className="text-center mb-1">
                      <span className="text-2xl font-bold text-red-600">{marketingAnalysis.formularioFriccao.taxaAbandonoEstimada}%</span>
                    </div>
                    <div className="h-3 bg-red-100 rounded-full overflow-hidden">
                      <div className="h-full bg-red-500 rounded-full" style={{ width: `${marketingAnalysis.formularioFriccao.taxaAbandonoEstimada}%` }} />
                    </div>
                    <p className="text-[10px] text-gray-400 text-center mt-1">Atual (8 campos)</p>
                  </div>
                  <div className="flex-1">
                    <div className="text-center mb-1">
                      <span className="text-2xl font-bold text-emerald-600">{marketingAnalysis.formularioFriccao.taxaAbandonoIdeal}%</span>
                    </div>
                    <div className="h-3 bg-emerald-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${marketingAnalysis.formularioFriccao.taxaAbandonoIdeal}%` }} />
                    </div>
                    <p className="text-[10px] text-gray-400 text-center mt-1">Ideal (5 campos)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h4 className="text-sm font-semibold text-gray-700 mb-4">Campos Recomendados</h4>

            <div className="space-y-2">
              {[
                { campo: "Nome", status: "manter", motivo: "Essencial" },
                { campo: "Telefone", status: "manter", motivo: "Canal principal" },
                { campo: "Instagram", status: "remover", motivo: "Coletar na pre-reuniao" },
                { campo: "Tipo profissional", status: "manter", motivo: "Qualificacao chave" },
                { campo: "Especialidade", status: "remover", motivo: "Coletar na pre-reuniao" },
                { campo: "Investe em trafego?", status: "manter", motivo: "Maturidade" },
                { campo: "Usa CRM?", status: "remover", motivo: "Nao e decisivo" },
                { campo: "Urgencia", status: "manter", motivo: "Prioridade de atendimento" },
              ].map((c, i) => (
                <div key={i} className={`flex items-center justify-between text-sm p-2 rounded-lg ${
                  c.status === "manter" ? "bg-emerald-50" : "bg-red-50"
                }`}>
                  <span className="font-medium text-gray-700">{c.campo}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">{c.motivo}</span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      c.status === "manter" ? "bg-emerald-200 text-emerald-700" : "bg-red-200 text-red-700"
                    }`}>
                      {c.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
          <AlertCircle size={18} className="text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold text-blue-800">Impacto estimado: +36% mais leads qualificados</p>
            <p className="text-xs text-blue-700 mt-1">
              Reduzir de 8 para 5 campos pode aumentar a taxa de conclusao do formulario de 45% para ~65%. Isso significa mais leads entrando no funil sem perder qualidade significativa na qualificacao.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
