"use client";

import SectionTitle from "../SectionTitle";
import MetricCard from "../MetricCard";
import { Package, DollarSign, Users, AlertCircle, CheckCircle, XCircle, Minus } from "lucide-react";
import { productAnalysis } from "../../data/analysis";

export default function ProdutoBlock() {
  return (
    <div className="space-y-10">
      <div>
        <div className="flex items-center gap-2 text-blue-600 text-xs font-semibold uppercase tracking-widest mb-2">
          <Package size={14} />
          Bloco 5
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Produto e Entrega</h2>
        <p className="text-gray-500 text-sm max-w-2xl">
          Analise da oferta, precificacao, comparacao competitiva e riscos de churn.
        </p>
      </div>

      {/* Precificacao */}
      <section>
        <SectionTitle icon={DollarSign} title="Analise de Precificacao" subtitle="Estrutura de preco e percepcao de valor" />

        <div className="grid grid-cols-4 gap-4 mb-6">
          <MetricCard label="Fee Mensal" value="R$4.000" subtitle="Operacao completa" accent="blue" />
          <MetricCard label="CloudIA Setup" value="R$550" subtitle="Pagamento unico" accent="gray" />
          <MetricCard label="CloudIA Mensal" value="R$400" subtitle="CRM + IA" accent="blue" />
          <MetricCard label="Total Mes 1" value="R$4.950" subtitle="Recorrente Floren: R$4.000" accent="yellow" />
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h4 className="text-sm font-semibold text-gray-700 mb-4">Percepcao de Valor</h4>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-gray-500 mb-3">O que o cliente recebe pelo pacote completo:</p>
              <div className="space-y-2">
                {[
                  "Trafego pago gerenciado (Meta + Google)",
                  "Producao de anuncios (roteiro, copy, design)",
                  "CRM de vendas configurado",
                  "Agente de IA no WhatsApp 24/7",
                  "Treinamento de vendas para secretaria",
                  "Scripts e cadencia de follow-up",
                  "Relatorios semanais de performance",
                  "Campanhas de reativacao de base",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <CheckCircle size={14} className="text-emerald-500 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-3">Valor percebido se comprado separadamente:</p>
              <div className="space-y-2">
                {[
                  { item: "Gestor de trafego", valor: "R$1.500-3.000/mes" },
                  { item: "Producao de criativos", valor: "R$1.000-2.000/mes" },
                  { item: "CRM", valor: "R$200-500/mes" },
                  { item: "Chatbot IA", valor: "R$500-1.500/mes" },
                  { item: "Consultoria comercial", valor: "R$2.000-5.000/mes" },
                  { item: "Treinamento de vendas", valor: "R$1.000-3.000 (unico)" },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between text-sm bg-gray-50 rounded-lg p-2">
                    <span className="text-gray-600">{item.item}</span>
                    <span className="font-medium text-gray-800">{item.valor}</span>
                  </div>
                ))}
                <div className="flex justify-between text-sm bg-emerald-50 rounded-lg p-2 font-bold">
                  <span className="text-emerald-700">Total separado</span>
                  <span className="text-emerald-700">R$6.200-15.000/mes</span>
                </div>
              </div>

              <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-xs text-blue-800">
                  <strong>Ancora de valor:</strong> R$4.000 (fee Floren) + R$400 CloudIA vs R$6.200-15.000 separado. Desconto percebido de 30-70%. Essa ancora deveria estar EXPLICITA na reuniao e na LP.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Competitivo */}
      <section>
        <SectionTitle icon={Users} title="Analise Competitiva" subtitle="Floren vs alternativas do mercado" />

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500">Concorrente</th>
                <th className="text-center px-5 py-3 text-xs font-semibold text-gray-500">Fee Mensal</th>
                <th className="text-center px-5 py-3 text-xs font-semibold text-gray-500">CRM</th>
                <th className="text-center px-5 py-3 text-xs font-semibold text-gray-500">IA</th>
                <th className="text-center px-5 py-3 text-xs font-semibold text-gray-500">Processo Comercial</th>
              </tr>
            </thead>
            <tbody>
              {productAnalysis.concorrentes.map((c, i) => (
                <tr key={i} className={`border-b last:border-0 ${c.nome === "Floren" ? "bg-blue-50" : "hover:bg-gray-50"}`}>
                  <td className={`px-5 py-3 font-medium ${c.nome === "Floren" ? "text-blue-700" : "text-gray-700"}`}>
                    {c.nome}
                    {c.nome === "Floren" && <span className="ml-2 text-[10px] bg-blue-200 text-blue-700 px-1.5 py-0.5 rounded-full">VOCE</span>}
                  </td>
                  <td className="px-5 py-3 text-center text-gray-600">R${c.fee}</td>
                  <td className="px-5 py-3 text-center">
                    {c.temCRM ? <CheckCircle size={16} className="mx-auto text-emerald-500" /> : <XCircle size={16} className="mx-auto text-gray-300" />}
                  </td>
                  <td className="px-5 py-3 text-center">
                    {c.temIA ? <CheckCircle size={16} className="mx-auto text-emerald-500" /> : <XCircle size={16} className="mx-auto text-gray-300" />}
                  </td>
                  <td className="px-5 py-3 text-center">
                    {c.temProcessoComercial ? <CheckCircle size={16} className="mx-auto text-emerald-500" /> : <XCircle size={16} className="mx-auto text-gray-300" />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 bg-emerald-50 border border-emerald-200 rounded-lg p-4">
          <p className="text-sm font-semibold text-emerald-800">Posicao competitiva: Forte</p>
          <p className="text-xs text-emerald-700 mt-1">
            A Floren e a unica que oferece as 3 camadas (CRM + IA + Processo Comercial) a um preco competitivo. Agencias genericas nao tem IA. Consultorias cobram 3-4x mais. Freelancers so fazem trafego. Esse e o maior diferencial e deveria ser explorado mais agressivamente na comunicacao.
          </p>
        </div>
      </section>

      {/* Churn */}
      <section>
        <SectionTitle icon={AlertCircle} title="Riscos de Churn" subtitle="Fatores que podem levar ao cancelamento" />

        <div className="space-y-3">
          {productAnalysis.churnRisks.map((risk, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800">{risk.risco}</p>
                  <div className="flex gap-4 mt-2">
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] text-gray-500">Impacto:</span>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 10 }).map((_, j) => (
                          <div key={j} className={`w-2 h-2 rounded-sm ${j < risk.impacto ? "bg-red-400" : "bg-gray-200"}`} />
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] text-gray-500">Probabilidade:</span>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 10 }).map((_, j) => (
                          <div key={j} className={`w-2 h-2 rounded-sm ${j < risk.probabilidade ? "bg-amber-400" : "bg-gray-200"}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                  risk.impacto * risk.probabilidade >= 50 ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"
                }`}>
                  Score: {risk.impacto * risk.probabilidade}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
