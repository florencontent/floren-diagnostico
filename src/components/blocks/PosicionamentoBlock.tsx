"use client";

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import SectionTitle from "../SectionTitle";
import { Target, Eye, FileText, CheckCircle, XCircle } from "lucide-react";
import { positioningAnalysis } from "../../data/analysis";

const narrativeData = Object.entries(positioningAnalysis.narrativeScore).map(([key, value]) => ({
  subject: key.charAt(0).toUpperCase() + key.slice(1),
  score: value,
  fullMark: 10,
}));

const diffData = positioningAnalysis.usp.diferenciais.map((d) => ({
  name: d.item,
  forca: d.forca,
}));

export default function PosicionamentoBlock() {
  return (
    <div className="space-y-10">
      <div>
        <div className="flex items-center gap-2 text-blue-600 text-xs font-semibold uppercase tracking-widest mb-2">
          <Target size={14} />
          Bloco 2
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Posicionamento e Narrativa</h2>
        <p className="text-gray-500 text-sm max-w-2xl">
          Analise da proposta de valor, diferenciacao, narrativa de vendas e eficacia da landing page.
        </p>
      </div>

      {/* USP e Diferenciais */}
      <section>
        <SectionTitle icon={Target} title="Proposta de Valor e Diferenciais" subtitle="Forca de cada diferencial vs mercado" />

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-4">
          <div className="bg-gradient-to-r from-[#0a1628] to-[#1e3a5f] rounded-lg p-5 mb-6">
            <p className="text-[10px] text-blue-300 uppercase tracking-widest mb-1">USP Atual</p>
            <p className="text-white text-lg font-semibold">{positioningAnalysis.usp.atual}</p>
            <div className="flex items-center gap-2 mt-2">
              <div className="h-1.5 w-24 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-blue-400 rounded-full" style={{ width: `${positioningAnalysis.usp.forca * 10}%` }} />
              </div>
              <span className="text-xs text-blue-300">{positioningAnalysis.usp.forca}/10</span>
            </div>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={diffData} layout="vertical" margin={{ left: 10, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" domain={[0, 10]} tick={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="name" width={180} tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 12 }} />
                <Bar dataKey="forca" radius={[0, 6, 6, 0]} barSize={22}>
                  {diffData.map((_, i) => (
                    <Cell key={i} fill={["#2563eb", "#10b981", "#3b82f6", "#6366f1"][i]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {positioningAnalysis.usp.diferenciais.map((d, i) => (
              <div key={i} className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs font-semibold text-gray-700">{d.item}</p>
                <p className="text-[11px] text-gray-500 mt-1">{d.mercado}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Narrativa Score */}
      <section>
        <SectionTitle icon={FileText} title="Score da Narrativa" subtitle="Avaliacao dos elementos de persuasao" />

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={narrativeData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 10]} tick={{ fontSize: 9 }} />
                  <Radar name="Score" dataKey="score" stroke="#2563eb" fill="#2563eb" fillOpacity={0.15} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h4 className="text-sm font-semibold text-gray-700 mb-4">Detalhamento</h4>
            <div className="space-y-3">
              {narrativeData.map((item) => (
                <div key={item.subject}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">{item.subject}</span>
                    <span className="font-semibold">{item.score}/10</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        item.score >= 7 ? "bg-emerald-500" : item.score >= 5 ? "bg-amber-500" : "bg-red-500"
                      }`}
                      style={{ width: `${item.score * 10}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-amber-50 border border-amber-200 rounded-lg p-3">
              <p className="text-xs font-semibold text-amber-800">Pontos fracos identificados:</p>
              <p className="text-xs text-amber-700 mt-1">
                Urgencia (4/10) e Emocao (5/10) sao os maiores gaps. O funil convence racionalmente mas falta criar pressao para acao imediata e conexao emocional com a dor do profissional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LP Analysis */}
      <section>
        <SectionTitle icon={Eye} title="Analise da Landing Page" subtitle="Pontos fortes e gaps identificados" />

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle size={16} className="text-emerald-600" />
              <h4 className="text-sm font-semibold text-emerald-700">Pontos Fortes ({positioningAnalysis.lpAnalysis.pontosFortesCount})</h4>
            </div>
            <div className="space-y-2">
              {positioningAnalysis.lpAnalysis.pontosFortes.map((p, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                  <span className="text-gray-700">{p}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <XCircle size={16} className="text-red-500" />
              <h4 className="text-sm font-semibold text-red-600">Gaps Identificados ({positioningAnalysis.lpAnalysis.gapsCount})</h4>
            </div>
            <div className="space-y-2">
              {positioningAnalysis.lpAnalysis.gaps.map((g, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0" />
                  <span className="text-gray-700">{g}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Analise detalhada narrativa */}
        <div className="mt-6 bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h4 className="text-sm font-semibold text-gray-700 mb-4">Analise da Coerencia Narrativa</h4>
          <div className="flex items-center gap-4">
            {["Anuncio", "Landing Page", "Formulario", "Reuniao"].map((etapa, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className={`px-3 py-2 rounded-lg text-xs font-medium ${
                  i === 3 ? "bg-amber-100 text-amber-700 border border-amber-200" : "bg-blue-50 text-blue-700 border border-blue-200"
                }`}>
                  {etapa}
                </div>
                {i < 3 && (
                  <div className="flex items-center">
                    <div className="w-8 h-0.5 bg-gray-300" />
                    <span className="text-[10px] text-emerald-600 font-semibold -ml-1">OK</span>
                    <div className="w-4 h-0.5 bg-gray-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-4">
            A narrativa e coerente do anuncio ate o formulario. O gap esta entre a promessa da LP (transformacao completa) e a reuniao de vendas, que poderia ter mais storytelling emocional e menos slides institucionais. A apresentacao e muito racional - falta conexao com a dor emocional do dentista/medico.
          </p>
        </div>
      </section>
    </div>
  );
}
