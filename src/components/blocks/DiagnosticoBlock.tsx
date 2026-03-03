"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
  CartesianGrid,
  Cell,
} from "recharts";
import MetricCard from "../MetricCard";
import SectionTitle from "../SectionTitle";
import { BarChart3, TrendingUp, DollarSign, AlertCircle, Calendar, SlidersHorizontal } from "lucide-react";
import { funnelStages, scenarios, projectionData, unitEconomics, monthlyRampUp } from "../../data/analysis";

const funnelChartData = funnelStages.map((s, i) => ({
  name: s.name,
  value: s.value,
  rate: s.rate,
  color: s.color,
  dropoff: i > 0 ? Math.round((1 - s.value / funnelStages[i - 1].value) * 100) : 0,
}));

const rampUpChartData = monthlyRampUp.map((m) => ({
  name: `M${m.mes}`,
  receitaMes: m.receitaMes,
  receitaAcumulada: m.receitaAcumulada,
  investAcumulado: m.investAcumulado,
  clientesAtivos: m.clientesAtivos,
  roas: m.roas,
}));

// Premissas fixas do funil
const TICKET = 4000;
const MESES_LTV = 6;

function simularFunil(investMensal: number, cpl: number, taxaAgendamento: number, taxaComparecimento: number, taxaFechamento: number) {
  const leadsMes = cpl > 0 ? Math.round(investMensal / cpl) : 0;
  const agendamentos = Math.round(leadsMes * (taxaAgendamento / 100));
  const comparecimentos = Math.round(agendamentos * (taxaComparecimento / 100));
  const fechamentos = Math.max(leadsMes > 0 ? 1 : 0, Math.round(comparecimentos * (taxaFechamento / 100)));

  // Simular ramp-up: meses 1-2 metade dos fechamentos, meses 3-6 steady-state
  const fechM1 = Math.max(fechamentos > 0 ? 1 : 0, Math.round(fechamentos * 0.5));
  const fechM2 = Math.max(fechamentos > 0 ? 1 : 0, Math.round(fechamentos * 0.75));
  let clientesAtivos = 0;
  let receitaAcumulada = 0;
  const meses = [];

  for (let m = 1; m <= 6; m++) {
    const fechMes = m === 1 ? fechM1 : m === 2 ? fechM2 : fechamentos;
    clientesAtivos += fechMes;
    const receitaMes = clientesAtivos * TICKET;
    receitaAcumulada += receitaMes;
    meses.push({ mes: m, fechMes, clientesAtivos, receitaMes, receitaAcumulada });
  }

  const investTotal = investMensal * MESES_LTV;
  const roas = investTotal > 0 ? receitaAcumulada / investTotal : 0;

  return { leadsMes, agendamentos, comparecimentos, fechamentos, clientesAtivos, receitaAcumulada, roas, investTotal, meses };
}

export default function DiagnosticoBlock() {
  const [investMensal, setInvestMensal] = useState(4000);
  const [cpl, setCpl] = useState(182);
  const [taxaAgend, setTaxaAgend] = useState(50);
  const [taxaComp, setTaxaComp] = useState(65);
  const [taxaFech, setTaxaFech] = useState(30);

  const sim = simularFunil(investMensal, cpl, taxaAgend, taxaComp, taxaFech);
  const base = simularFunil(4000, 182, 50, 65, 30);

  const diffRoas = sim.roas - base.roas;
  const diffFat = sim.receitaAcumulada - base.receitaAcumulada;

  const simFunnelData = [
    { name: "Leads (Forms)", value: sim.leadsMes, color: "#1e3a5f" },
    { name: "Agendamentos", value: sim.agendamentos, color: "#1e4d7b" },
    { name: "Comparecimentos", value: sim.comparecimentos, color: "#2563eb" },
    { name: "Fechamentos", value: sim.fechamentos, color: "#3b82f6" },
  ];

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-blue-600 text-xs font-semibold uppercase tracking-widest mb-2">
          <BarChart3 size={14} />
          Bloco 1
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Diagnostico do Funil Atual</h2>
        <p className="text-gray-500 text-sm max-w-2xl">
          Analise completa das taxas de conversao, unit economics, cenarios de resultado e sensibilidade do funil comercial da Floren.
        </p>
      </div>

      {/* 1.1 Funil com taxas */}
      <section>
        <SectionTitle icon={BarChart3} title="Mapeamento do Funil" subtitle="Taxas de conversao entre cada etapa (steady-state mensal)" />

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelChartData} layout="vertical" margin={{ left: 20, right: 40 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 12 }} />
                <Tooltip
                  formatter={(value: number) => [value.toLocaleString("pt-BR"), "Volume"]}
                  contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 12 }}
                />
                <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={28}>
                  {funnelChartData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Taxas entre etapas */}
          <div className="mt-6 grid grid-cols-4 gap-2">
            {funnelChartData.slice(1).map((stage, i) => (
              <div key={i} className="text-center">
                <div className="text-[10px] text-gray-400 mb-1">
                  {funnelChartData[i].name} → {stage.name}
                </div>
                <div className="text-lg font-bold text-gray-800">{stage.rate}</div>
                <div className="text-[10px] text-red-400">-{stage.dropoff}% perda</div>
              </div>
            ))}
          </div>
        </div>

        {/* Insight box */}
        <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-4 flex gap-3">
          <AlertCircle size={18} className="text-amber-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold text-amber-800">Maior vazamento: Agendamento → Comparecimento</p>
            <p className="text-xs text-amber-700 mt-1">
              35% dos leads que agendam NAO comparecem. Este e o gargalo #1 do funil.
              Benchmark do mercado B2B: 25% no-show. Estrategias de aquecimento e lembretes podem reduzir para 20%.
            </p>
          </div>
        </div>
      </section>

      {/* 1.2 Ramp-Up Mensal */}
      <section>
        <SectionTitle icon={Calendar} title="Ramp-Up Mensal" subtitle="Evolucao mes a mes com acumulo de receita recorrente" />

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500">Mes</th>
                <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500">Forms</th>
                <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500">Agend.</th>
                <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500">Comp.</th>
                <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500">Fech.</th>
                <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500">Ativos</th>
                <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500">Receita/Mes</th>
                <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500">Acumulada</th>
                <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500">ROAS</th>
              </tr>
            </thead>
            <tbody>
              {monthlyRampUp.map((m) => (
                <tr key={m.mes} className={`border-b last:border-0 hover:bg-gray-50 ${m.mes === 6 ? "bg-blue-50" : ""}`}>
                  <td className="px-4 py-3">
                    <div className="font-medium text-gray-700">M{m.mes}</div>
                    <div className="text-[10px] text-gray-400">{m.label.split("(")[1]?.replace(")", "") || ""}</div>
                  </td>
                  <td className="px-3 py-3 text-center text-gray-600">{m.formularios}</td>
                  <td className="px-3 py-3 text-center text-gray-600">{m.agendamentos}</td>
                  <td className="px-3 py-3 text-center text-gray-600">{m.comparecimentos}</td>
                  <td className="px-3 py-3 text-center font-semibold text-gray-800">{m.fechamentos}</td>
                  <td className="px-3 py-3 text-center">
                    <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-2 py-0.5 rounded-full">{m.clientesAtivos}</span>
                  </td>
                  <td className="px-3 py-3 text-right font-medium text-gray-700">R${(m.receitaMes / 1000).toFixed(0)}k</td>
                  <td className="px-3 py-3 text-right font-semibold text-emerald-700">R${(m.receitaAcumulada / 1000).toFixed(0)}k</td>
                  <td className="px-3 py-3 text-center">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      m.roas >= 5 ? "bg-emerald-100 text-emerald-700" : m.roas >= 3 ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"
                    }`}>
                      {m.roas.toFixed(1)}x
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Ramp-up chart */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h4 className="text-sm font-semibold text-gray-700 mb-4">Receita Acumulada vs Investimento Acumulado</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={rampUpChartData} margin={{ left: 10, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tickFormatter={(v) => `R$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 10 }} />
                <Tooltip
                  formatter={(value: number, name: string) => [`R$${value.toLocaleString("pt-BR")}`, name === "receitaAcumulada" ? "Receita Acum." : "Invest. Acum."]}
                  contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 12 }}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="receitaAcumulada" stroke="#10b981" strokeWidth={2.5} dot={{ r: 4 }} name="Receita Acumulada" />
                <Line type="monotone" dataKey="investAcumulado" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3 }} name="Investimento Acumulado" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="mt-4 bg-emerald-50 border border-emerald-200 rounded-lg p-4 flex gap-3">
          <TrendingUp size={18} className="text-emerald-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold text-emerald-800">Efeito bola de neve da recorrencia</p>
            <p className="text-xs text-emerald-700 mt-1">
              A partir do mes 3, a receita de clientes existentes supera o investimento mensal. No mes 6, com 10 clientes ativos, a receita mensal e de R$40k vs R$4k investidos. ROAS acumulado: 5.17x.
            </p>
          </div>
        </div>
      </section>

      {/* 1.3 Unit Economics */}
      <section>
        <SectionTitle icon={DollarSign} title="Unit Economics" subtitle="Economia unitaria por cliente" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <MetricCard label="LTV por Cliente" value={`R$${unitEconomics.receitaPorCliente.ltv.toLocaleString("pt-BR")}`} subtitle={`${unitEconomics.receitaPorCliente.ltvMeses} meses x R$${unitEconomics.receitaPorCliente.feeMensal.toLocaleString("pt-BR")}`} accent="green" trend="up" trendLabel="Solido" />
          <MetricCard label="CAC (trafego)" value={`R$${unitEconomics.custoPorCliente.cacTrafego.toLocaleString("pt-BR")}`} subtitle="R$24k invest / 10 clientes" accent="blue" trend="neutral" trendLabel="Saudavel" />
          <MetricCard label="LTV:CAC Ratio" value={`${unitEconomics.ltvCacRatio}x`} subtitle="Benchmark: >3x e bom" accent="green" trend="up" trendLabel="Excelente" />
          <MetricCard label="Payback" value={`${unitEconomics.paybackPeriod} mes`} subtitle="Recupera CAC em ~18 dias" accent="green" trend="up" trendLabel="Rapido" />
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h4 className="text-sm font-semibold text-gray-700 mb-4">Resumo Financeiro do Ciclo de 6 Meses</h4>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-medium text-gray-500 mb-3">RECEITA</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Fee mensal (Floren)</span>
                  <span className="font-semibold">R${unitEconomics.receitaPorCliente.feeMensal.toLocaleString("pt-BR")}/mes</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">LTV (6 meses)</span>
                  <span className="font-semibold">R${unitEconomics.receitaPorCliente.ltv.toLocaleString("pt-BR")}/cliente</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Clientes no ciclo</span>
                  <span className="font-semibold">{unitEconomics.clientesTotal6m}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-emerald-700 bg-emerald-50 rounded-lg p-2 mt-2">
                  <span>Faturamento Acumulado 6m</span>
                  <span>R${unitEconomics.faturamentoTotal6m.toLocaleString("pt-BR")}</span>
                </div>
              </div>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 mb-3">INVESTIMENTO</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Trafego mensal</span>
                  <span className="font-semibold">R${unitEconomics.investimentoMensal.toLocaleString("pt-BR")}/mes</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">CAC por cliente</span>
                  <span className="font-semibold">R${unitEconomics.custoPorCliente.cacTrafego.toLocaleString("pt-BR")}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Investimento total 6m</span>
                  <span className="font-semibold">R${unitEconomics.investimentoTotal6m.toLocaleString("pt-BR")}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-blue-700 bg-blue-50 rounded-lg p-2 mt-2">
                  <span>ROAS Final</span>
                  <span>{unitEconomics.roasMeta}x</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1.4 Cenarios */}
      <section>
        <SectionTitle icon={TrendingUp} title="Simulacao de Cenarios" subtitle="Projecoes de 6 meses com diferentes premissas" />

        <div className="grid grid-cols-3 gap-4 mb-6">
          {scenarios.map((s) => (
            <div
              key={s.label}
              className={`bg-white rounded-xl border shadow-sm p-5 ${
                s.label === "Realista" ? "border-blue-300 ring-2 ring-blue-100" : "border-gray-100"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    s.label === "Conservador"
                      ? "bg-gray-100 text-gray-600"
                      : s.label === "Realista"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-emerald-100 text-emerald-700"
                  }`}
                >
                  {s.label}
                </span>
                <span className="text-xs text-gray-400">CPL R${s.cpl}</span>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Leads/mes</span>
                  <span className="font-medium">{s.leads}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Agendamentos</span>
                  <span className="font-medium">{s.agendamentos}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Comparecimentos</span>
                  <span className="font-medium">{s.comparecimentos}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Fechamentos/mes</span>
                  <span className="font-bold">{s.fechamentos}</span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Clientes acum. 6m</span>
                    <span className="font-bold">{s.clientesAcumulados6m}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Faturamento 6m</span>
                    <span className="font-bold text-emerald-700">R${s.faturamento6m.toLocaleString("pt-BR")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">ROAS</span>
                    <span className={`font-bold ${s.roas >= 5 ? "text-emerald-700" : s.roas >= 3 ? "text-blue-700" : "text-amber-700"}`}>{s.roas}x</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Projecao 6 meses */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h4 className="text-sm font-semibold text-gray-700 mb-4">Projecao de Faturamento Acumulado (6 meses)</h4>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={projectionData} margin={{ left: 10, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="mes" tick={{ fontSize: 10 }} />
                <YAxis tickFormatter={(v) => `R$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 10 }} />
                <Tooltip
                  formatter={(value: number) => [`R$${value.toLocaleString("pt-BR")}`, ""]}
                  contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 12 }}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="conservador" stroke="#9ca3af" strokeWidth={2} dot={false} name="Conservador" />
                <Line type="monotone" dataKey="realista" stroke="#2563eb" strokeWidth={2.5} dot={false} name="Realista" />
                <Line type="monotone" dataKey="otimista" stroke="#10b981" strokeWidth={2} dot={false} name="Otimista" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Simulador de Conversoes */}
      <section>
        <SectionTitle icon={SlidersHorizontal} title="Simulador de Conversoes do Funil" subtitle="Altere as taxas e veja o impacto em tempo real no faturamento e ROAS" />

        {/* Inputs de Trafego */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Volume de Trafego</p>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-2">Investimento mensal em trafego</label>
              <div className="flex items-center gap-3">
                <span className="text-gray-400 font-medium">R$</span>
                <input
                  type="number"
                  min={500}
                  max={100000}
                  step={500}
                  value={investMensal}
                  onChange={(e) => setInvestMensal(Math.max(500, Number(e.target.value) || 500))}
                  className="w-32 px-3 py-2 border border-gray-200 rounded-lg text-center text-lg font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <span className="text-[10px] text-gray-400">(base: R$4.000)</span>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-2">CPL (Custo por Lead)</label>
              <div className="flex items-center gap-3">
                <span className="text-gray-400 font-medium">R$</span>
                <input
                  type="number"
                  min={10}
                  max={1000}
                  step={10}
                  value={cpl}
                  onChange={(e) => setCpl(Math.max(10, Number(e.target.value) || 10))}
                  className="w-32 px-3 py-2 border border-gray-200 rounded-lg text-center text-lg font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <span className="text-[10px] text-gray-400">(base: R$182)</span>
              </div>
            </div>
          </div>
          <div className="mt-3 bg-gray-50 rounded-lg px-4 py-2 flex items-center gap-2">
            <span className="text-xs text-gray-500">Com esses valores, voce gera</span>
            <span className="text-sm font-bold text-gray-800">{sim.leadsMes} leads/mes</span>
            <span className="text-xs text-gray-500">e investe</span>
            <span className="text-sm font-bold text-gray-800">R${(investMensal * 6).toLocaleString("pt-BR")}</span>
            <span className="text-xs text-gray-500">em 6 meses</span>
          </div>
        </div>

        {/* Inputs de Conversao */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-6">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Taxas de Conversao</p>
          <div className="grid grid-cols-3 gap-8">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-2">Lead → Agendamento</label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={taxaAgend}
                  onChange={(e) => setTaxaAgend(Math.min(100, Math.max(1, Number(e.target.value) || 1)))}
                  className="w-20 px-3 py-2 border border-gray-200 rounded-lg text-center text-lg font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <span className="text-gray-400 font-medium">%</span>
                <span className="text-[10px] text-gray-400">(base: 50%)</span>
              </div>
              <input
                type="range"
                min={1}
                max={100}
                value={taxaAgend}
                onChange={(e) => setTaxaAgend(Number(e.target.value))}
                className="w-full mt-2 accent-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-2">Agendamento → Reuniao</label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={taxaComp}
                  onChange={(e) => setTaxaComp(Math.min(100, Math.max(1, Number(e.target.value) || 1)))}
                  className="w-20 px-3 py-2 border border-gray-200 rounded-lg text-center text-lg font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <span className="text-gray-400 font-medium">%</span>
                <span className="text-[10px] text-gray-400">(base: 65%)</span>
              </div>
              <input
                type="range"
                min={1}
                max={100}
                value={taxaComp}
                onChange={(e) => setTaxaComp(Number(e.target.value))}
                className="w-full mt-2 accent-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-2">Reuniao → Venda</label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={taxaFech}
                  onChange={(e) => setTaxaFech(Math.min(100, Math.max(1, Number(e.target.value) || 1)))}
                  className="w-20 px-3 py-2 border border-gray-200 rounded-lg text-center text-lg font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <span className="text-gray-400 font-medium">%</span>
                <span className="text-[10px] text-gray-400">(base: 30%)</span>
              </div>
              <input
                type="range"
                min={1}
                max={100}
                value={taxaFech}
                onChange={(e) => setTaxaFech(Number(e.target.value))}
                className="w-full mt-2 accent-blue-500"
              />
            </div>
          </div>

          {/* Botao resetar */}
          <div className="mt-4 flex justify-end">
            <button
              onClick={() => { setInvestMensal(4000); setCpl(182); setTaxaAgend(50); setTaxaComp(65); setTaxaFech(30); }}
              className="text-xs text-blue-600 hover:text-blue-800 font-medium px-3 py-1 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Resetar para valores base
            </button>
          </div>
        </div>

        {/* Funil visual */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h4 className="text-sm font-semibold text-gray-700 mb-4">Funil Simulado (mensal)</h4>
            <div className="space-y-3">
              {simFunnelData.map((stage, i) => {
                const maxVal = simFunnelData[0].value;
                const widthPct = Math.max(15, (stage.value / maxVal) * 100);
                const taxa = i > 0 ? `${i === 1 ? taxaAgend : i === 2 ? taxaComp : taxaFech}%` : null;
                return (
                  <div key={i}>
                    {i > 0 && (
                      <div className="flex items-center gap-2 my-1 ml-4">
                        <div className="w-4 h-4 flex items-center justify-center">
                          <svg width="10" height="10" viewBox="0 0 10 10"><path d="M5 0 L5 10" stroke="#9ca3af" strokeWidth="1.5"/><path d="M2 7 L5 10 L8 7" stroke="#9ca3af" strokeWidth="1.5" fill="none"/></svg>
                        </div>
                        <span className={`text-xs font-bold ${
                          (i === 1 && taxaAgend !== 50) || (i === 2 && taxaComp !== 65) || (i === 3 && taxaFech !== 30)
                            ? "text-blue-600" : "text-gray-400"
                        }`}>{taxa}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-3">
                      <div
                        className="h-10 rounded-lg flex items-center px-4 transition-all duration-300"
                        style={{ width: `${widthPct}%`, backgroundColor: stage.color }}
                      >
                        <span className="text-white font-bold text-sm">{stage.value}</span>
                      </div>
                      <span className="text-xs text-gray-500 whitespace-nowrap">{stage.name}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Resultado */}
          <div className="space-y-4">
            <div className={`rounded-xl border shadow-sm p-6 ${sim.roas >= 5 ? "bg-emerald-50 border-emerald-200" : sim.roas >= 3 ? "bg-blue-50 border-blue-200" : "bg-amber-50 border-amber-200"}`}>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">Resultado em 6 meses</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-3xl font-bold text-gray-900">R${(sim.receitaAcumulada / 1000).toFixed(0)}k</p>
                  <p className="text-xs text-gray-500 mt-1">Faturamento acumulado</p>
                  {diffFat !== 0 && (
                    <p className={`text-xs font-semibold mt-1 ${diffFat > 0 ? "text-emerald-600" : "text-red-600"}`}>
                      {diffFat > 0 ? "+" : ""}R${(diffFat / 1000).toFixed(0)}k vs base
                    </p>
                  )}
                </div>
                <div>
                  <p className={`text-3xl font-bold ${sim.roas >= 5 ? "text-emerald-700" : sim.roas >= 3 ? "text-blue-700" : "text-amber-700"}`}>{sim.roas.toFixed(1)}x</p>
                  <p className="text-xs text-gray-500 mt-1">ROAS</p>
                  {diffRoas !== 0 && (
                    <p className={`text-xs font-semibold mt-1 ${diffRoas > 0 ? "text-emerald-600" : "text-red-600"}`}>
                      {diffRoas > 0 ? "+" : ""}{diffRoas.toFixed(1)}x vs base
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-800">{sim.fechamentos}</p>
                  <p className="text-[10px] text-gray-500">Fechamentos/mes</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-800">{sim.clientesAtivos}</p>
                  <p className="text-[10px] text-gray-500">Clientes ativos no mes 6</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-800">{sim.agendamentos}</p>
                  <p className="text-[10px] text-gray-500">Agendamentos/mes</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-800">{sim.comparecimentos}</p>
                  <p className="text-[10px] text-gray-500">Comparecimentos/mes</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <p className="text-xs font-semibold text-gray-500 mb-3">Evolucao mensal</p>
              <div className="space-y-1.5">
                {sim.meses.map((m) => (
                  <div key={m.mes} className="flex items-center gap-2 text-xs">
                    <span className="text-gray-400 w-6 font-mono">M{m.mes}</span>
                    <span className="text-gray-500 w-16">+{m.fechMes} fech.</span>
                    <span className="font-medium text-gray-700 w-20">{m.clientesAtivos} ativos</span>
                    <div className="flex-1 bg-gray-100 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-emerald-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(m.receitaAcumulada / sim.receitaAcumulada) * 100}%` }}
                      />
                    </div>
                    <span className="font-semibold text-gray-700 w-14 text-right">R${(m.receitaAcumulada / 1000).toFixed(0)}k</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Insight dinâmico */}
        {(investMensal !== 4000 || cpl !== 182 || taxaAgend !== 50 || taxaComp !== 65 || taxaFech !== 30) && (
          <div className={`mt-2 rounded-lg p-4 flex gap-3 ${diffFat >= 0 ? "bg-emerald-50 border border-emerald-200" : "bg-red-50 border border-red-200"}`}>
            <TrendingUp size={18} className={`mt-0.5 flex-shrink-0 ${diffFat >= 0 ? "text-emerald-600" : "text-red-600"}`} />
            <div>
              <p className={`text-sm font-semibold ${diffFat >= 0 ? "text-emerald-800" : "text-red-800"}`}>
                {diffFat >= 0 ? "Impacto positivo no faturamento" : "Atencao: faturamento abaixo da base"}
              </p>
              <p className={`text-xs mt-1 ${diffFat >= 0 ? "text-emerald-700" : "text-red-700"}`}>
                Com essas taxas, o faturamento acumulado em 6 meses seria de R${(sim.receitaAcumulada / 1000).toFixed(0)}k ({diffFat >= 0 ? "+" : ""}R${(diffFat / 1000).toFixed(0)}k vs cenario base), com ROAS de {sim.roas.toFixed(1)}x sobre R${(sim.investTotal / 1000).toFixed(0)}k investidos em trafego.
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
