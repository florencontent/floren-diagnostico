"use client";

import { useState } from "react";
import Sidebar from "../components/Sidebar";
import DiagnosticoBlock from "../components/blocks/DiagnosticoBlock";
import PosicionamentoBlock from "../components/blocks/PosicionamentoBlock";
import MarketingBlock from "../components/blocks/MarketingBlock";
import ComercialBlock from "../components/blocks/ComercialBlock";
import ProdutoBlock from "../components/blocks/ProdutoBlock";
import FortesBlock from "../components/blocks/FortesBlock";
import RiscosBlock from "../components/blocks/RiscosBlock";
import RecomendacoesBlock from "../components/blocks/RecomendacoesBlock";

const blocks: Record<string, React.ReactNode> = {
  diagnostico: <DiagnosticoBlock />,
  posicionamento: <PosicionamentoBlock />,
  marketing: <MarketingBlock />,
  comercial: <ComercialBlock />,
  produto: <ProdutoBlock />,
  fortes: <FortesBlock />,
  riscos: <RiscosBlock />,
  recomendacoes: <RecomendacoesBlock />,
};

export default function Home() {
  const [activeBlock, setActiveBlock] = useState("diagnostico");

  return (
    <div className="flex min-h-screen bg-[#f8f9fb]">
      <Sidebar activeBlock={activeBlock} onSelect={setActiveBlock} />
      <main className="ml-72 flex-1 p-10 max-w-[1200px]">
        {blocks[activeBlock]}
      </main>
    </div>
  );
}
