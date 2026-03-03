"use client";

import {
  BarChart3,
  Target,
  Megaphone,
  HandshakeIcon,
  Package,
  Zap,
  AlertTriangle,
  Lightbulb,
} from "lucide-react";

const blocks = [
  { id: "diagnostico", label: "Diagnostico do Funil", icon: BarChart3 },
  { id: "posicionamento", label: "Posicionamento e Narrativa", icon: Target },
  { id: "marketing", label: "Marketing e Trafego", icon: Megaphone },
  { id: "comercial", label: "Processo Comercial", icon: HandshakeIcon },
  { id: "produto", label: "Produto e Entrega", icon: Package },
  { id: "fortes", label: "Pontos Fortes", icon: Zap },
  { id: "riscos", label: "Gaps e Riscos", icon: AlertTriangle },
  { id: "recomendacoes", label: "Recomendacoes", icon: Lightbulb },
];

interface SidebarProps {
  activeBlock: string;
  onSelect: (id: string) => void;
}

export default function Sidebar({ activeBlock, onSelect }: SidebarProps) {
  return (
    <aside className="w-72 bg-[#0a1628] text-white flex flex-col min-h-screen fixed left-0 top-0 z-10">
      <div className="px-6 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-700 rounded-lg flex items-center justify-center text-sm font-bold">
            F
          </div>
          <div>
            <h1 className="text-base font-semibold tracking-tight">FLOREN</h1>
            <p className="text-[11px] text-gray-400 tracking-wide">ANALISE ESTRATEGICA</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-4 px-3">
        <p className="px-3 text-[10px] font-semibold text-gray-500 uppercase tracking-widest mb-3">
          Blocos de Analise
        </p>
        {blocks.map((block, idx) => {
          const Icon = block.icon;
          const isActive = activeBlock === block.id;
          return (
            <button
              key={block.id}
              onClick={() => onSelect(block.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 text-left transition-all duration-150 group cursor-pointer ${
                isActive
                  ? "bg-white/10 text-white"
                  : "text-gray-400 hover:bg-white/5 hover:text-gray-200"
              }`}
            >
              <span
                className={`text-[10px] font-mono w-5 h-5 rounded flex items-center justify-center ${
                  isActive ? "bg-blue-500 text-white" : "bg-white/5 text-gray-500"
                }`}
              >
                {idx + 1}
              </span>
              <Icon size={16} className={isActive ? "text-blue-400" : "text-gray-500"} />
              <span className="text-[13px] font-medium">{block.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="px-6 py-4 border-t border-white/10">
        <p className="text-[10px] text-gray-500">Consultoria Estrategica</p>
        <p className="text-[10px] text-gray-600">Funil Comercial B2B</p>
      </div>
    </aside>
  );
}
