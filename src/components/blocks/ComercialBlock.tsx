"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import SectionTitle from "../SectionTitle";
import MetricCard from "../MetricCard";
import { HandshakeIcon, Presentation, PhoneOff, MessageSquare, AlertCircle, Clock } from "lucide-react";
import { salesProcess } from "../../data/analysis";

export default function ComercialBlock() {
  return (
    <div className="space-y-10">
      <div>
        <div className="flex items-center gap-2 text-blue-600 text-xs font-semibold uppercase tracking-widest mb-2">
          <HandshakeIcon size={14} />
          Bloco 4
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Processo Comercial e Vendas</h2>
        <p className="text-gray-500 text-sm max-w-2xl">
          Estrutura da reuniao de vendas, objecoes recorrentes, no-show e ciclo de fechamento.
        </p>
      </div>

      {/* Reuniao */}
      <section>
        <SectionTitle icon={Presentation} title="Estrutura da Reuniao de Vendas" subtitle="Analise slide a slide da apresentacao" />

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesProcess.reuniaoStructure} margin={{ left: 10, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="etapa" tick={{ fontSize: 9 }} angle={-20} textAnchor="end" height={60} />
                <YAxis domain={[0, 10]} tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 12 }} />
                <Bar dataKey="eficacia" name="Eficacia" radius={[4, 4, 0, 0]} barSize={28}>
                  {salesProcess.reuniaoStructure.map((item, i) => (
                    <Cell key={i} fill={item.eficacia >= 8 ? "#10b981" : item.eficacia >= 7 ? "#2563eb" : "#f59e0b"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
              <p className="text-xs font-semibold text-emerald-800">Momentos mais fortes</p>
              <p className="text-xs text-emerald-700 mt-1">CloudIA/IA (9/10) e Problemas das clinicas (8/10). A demo da IA e o ponto alto da reuniao.</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
              <p className="text-xs font-semibold text-amber-800">Pontos a melhorar</p>
              <p className="text-xs text-amber-700 mt-1">Fases do projeto (6/10) e Investimento (6/10). O preco aparece sem ancora de valor suficiente.</p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-xs font-semibold text-blue-800">Recomendacao</p>
              <p className="text-xs text-blue-700 mt-1">Adicionar simulacao personalizada com dados da clinica ANTES do preco. Transformar o slide de investimento em comparacao de cenarios.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Objecoes */}
      <section>
        <SectionTitle icon={MessageSquare} title="Objecoes Recorrentes" subtitle="Frequencia e dificuldade de contorno" />

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500">Objecao</th>
                <th className="text-center px-5 py-3 text-xs font-semibold text-gray-500">Frequencia</th>
                <th className="text-center px-5 py-3 text-xs font-semibold text-gray-500">Dificuldade</th>
                <th className="text-center px-5 py-3 text-xs font-semibold text-gray-500">Prioridade</th>
              </tr>
            </thead>
            <tbody>
              {salesProcess.objecoesComuns.map((obj, i) => {
                const prioridade = (obj.frequencia * obj.dificuldade) / 10;
                return (
                  <tr key={i} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="px-5 py-3 font-medium text-gray-700">{obj.objecao}</td>
                    <td className="px-5 py-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-16 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: `${obj.frequencia * 2.5}%` }} />
                        </div>
                        <span className="text-xs text-gray-500">{obj.frequencia}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        obj.dificuldade >= 8 ? "bg-red-100 text-red-700" : obj.dificuldade >= 6 ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
                      }`}>
                        {obj.dificuldade}/10
                      </span>
                    </td>
                    <td className="px-5 py-3 text-center">
                      <span className={`text-sm font-bold ${
                        prioridade >= 25 ? "text-red-600" : prioridade >= 15 ? "text-amber-600" : "text-gray-500"
                      }`}>
                        {prioridade.toFixed(0)}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
          <AlertCircle size={18} className="text-red-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold text-red-800">Objecao mais perigosa: &quot;Ja tentei marketing e nao funcionou&quot;</p>
            <p className="text-xs text-red-700 mt-1">
              Frequencia de 15% mas dificuldade 9/10. Este lead tem trauma. A unica forma de contornar e com prova concreta e especifica (dados, nao promessa). Considere criar um material de &quot;por que sua agencia anterior nao funcionou&quot; para enviar antes da reuniao.
            </p>
          </div>
        </div>
      </section>

      {/* No-show */}
      <section>
        <SectionTitle icon={PhoneOff} title="Analise de No-show" subtitle="Estrategias atuais vs recomendadas" />

        <div className="grid grid-cols-3 gap-4 mb-6">
          <MetricCard label="No-show Atual" value="39%" subtitle="4 em 10 nao comparecem" accent="red" trend="down" trendLabel="Acima do benchmark" />
          <MetricCard label="Benchmark B2B" value="25%" subtitle="Funis de aplicacao" accent="blue" trend="neutral" trendLabel="Referencia" />
          <MetricCard label="Meta Realista" value="20%" subtitle="Com todas as otimizacoes" accent="green" trend="up" trendLabel="+19pp melhoria" />
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h4 className="text-sm font-semibold text-gray-700 mb-3">Estrategias Atuais (2)</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm p-2 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-gray-400" />
                <span>Lembrete 1 dia antes (WhatsApp)</span>
              </div>
              <div className="flex items-center gap-2 text-sm p-2 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-gray-400" />
                <span>Lembrete no dia da reuniao</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h4 className="text-sm font-semibold text-emerald-700 mb-3">Estrategias Recomendadas (+4)</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm p-2 bg-emerald-50 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Video de aquecimento apos agendamento</span>
              </div>
              <div className="flex items-center gap-2 text-sm p-2 bg-emerald-50 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Lembrete H-2h com confirmacao ativa</span>
              </div>
              <div className="flex items-center gap-2 text-sm p-2 bg-emerald-50 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Conteudo de valor entre agend. e reuniao</span>
              </div>
              <div className="flex items-center gap-2 text-sm p-2 bg-emerald-50 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Mensagem de &quot;vaga confirmada&quot; com escassez</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ciclo de vendas */}
      <section>
        <SectionTitle icon={Clock} title="Ciclo de Vendas" subtitle="Tempo medio do primeiro contato ao fechamento" />

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-6">
            {[
              { etapa: "Lead", dias: "D0", color: "bg-blue-500" },
              { etapa: "Formulario", dias: "D0", color: "bg-blue-400" },
              { etapa: "Agendamento", dias: "D0-D3", color: "bg-indigo-500" },
              { etapa: "Reuniao", dias: "D3-D7", color: "bg-violet-500" },
              { etapa: "Follow-up", dias: "D7-D21", color: "bg-amber-500" },
              { etapa: "Decisao", dias: "D14-D30", color: "bg-emerald-500" },
            ].map((e, i) => (
              <div key={i} className="flex items-center gap-2 flex-1">
                <div className={`h-10 rounded-lg ${e.color} flex items-center justify-center px-3 w-full`}>
                  <div className="text-center">
                    <p className="text-[10px] text-white/80">{e.dias}</p>
                    <p className="text-xs text-white font-semibold">{e.etapa}</p>
                  </div>
                </div>
                {i < 5 && <div className="w-3 h-0.5 bg-gray-300 flex-shrink-0" />}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-gray-800">14-30</p>
              <p className="text-xs text-gray-500">Dias ciclo medio</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-amber-600">D7-D21</p>
              <p className="text-xs text-gray-500">Fase mais longa (follow-up)</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-emerald-600">65%</p>
              <p className="text-xs text-gray-500">Fecham na reuniao ou D+7</p>
            </div>
          </div>

          <p className="text-xs text-gray-500 mt-4">
            O ciclo e saudavel para B2B high-ticket. O maior risco esta entre D7-D21 (follow-up), onde o lead esfria. Recomendacao: criar cadencia de 5-7 toques com conteudo de valor, nao so cobranca.
          </p>
        </div>
      </section>
    </div>
  );
}
