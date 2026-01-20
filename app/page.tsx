"use client";

import { useState } from "react";
import PageContainer from "@/components/layout/PageContainer";
import { KpiCard } from "@/components/kpi/KpiCard";
import { BankHoursLineChart } from "@/components/charts/BankHoursLineChart";
import { CompositionBars } from "@/components/charts/CompositionBars";
import { LunchTimeChart } from "@/components/charts/LunchTimeChart";
import { DayDetailsTable } from "@/components/table/DayDetailsTable";
import { InsightCard } from "@/components/insights/InsightCard";
import Card from "@/components/ui/Card";
import Modal from "@/components/ui/Modal";

const dayDetails = [
  { label: "Entrada", value: "07:54" },
  { label: "Almoco", value: "12:08 - 13:16" },
  { label: "Saida", value: "17:22" },
];

export default function DashboardPage() {
  const [open, setOpen] = useState(false);

  return (
    <PageContainer>
      <section className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Resumo executivo</h2>
          <p className="text-sm text-gray-400">Indicadores e tendencias principais</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-full bg-[#1F232B] border border-[#2A2F38] text-sm text-gray-300 hover:-translate-y-0.5 transition">
            Periodo: 90 dias
          </button>
          <button className="px-4 py-2 rounded-full bg-red-500 text-sm text-white hover:-translate-y-0.5 transition">
            Exportar
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
        <KpiCard title="Saldo Banco de Horas" value="+12h 35m" color="green" subtitle="Comparado ao periodo anterior" />
        <KpiCard title="Media diaria" value="8h 12m" color="blue" subtitle="Jornada padrao 8h" />
        <KpiCard title="Total de atrasos" value="9 ocorrencias" color="red" subtitle="Pico nas segundas" />
        <KpiCard title="Saidas antecipadas" value="4 dias" color="gray" subtitle="2 justificadas" />
        <KpiCard title="Creditos no periodo" value="+18h 02m" color="green" subtitle="Horas extra validas" />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[2.2fr_1fr] gap-4">
        <Card className="p-4 flex flex-col min-h-[360px]">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">Evolucao do banco de horas</h3>
            <span className="text-xs text-gray-400 bg-[#2B2F38] px-3 py-1 rounded-full">Atualizado agora</span>
          </div>
          <div className="flex-1 mt-2">
            <BankHoursLineChart onPointClick={() => setOpen(true)} />
          </div>
        </Card>
        <Card className="p-4 flex flex-col min-h-[360px]">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">Composicao do banco</h3>
            <span className="text-xs text-gray-400 bg-[#2B2F38] px-3 py-1 rounded-full">Ultimos 90 dias</span>
          </div>
          <div className="flex-1 mt-2">
            <CompositionBars />
          </div>
        </Card>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[2.2fr_1fr] gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-white">Detalhes diarios</h3>
            <button className="text-xs text-gray-400 border border-[#2A2F38] px-3 py-1 rounded-full hover:text-white transition">
              Ver tudo
            </button>
          </div>
          <div className="max-h-[260px] overflow-auto">
            <DayDetailsTable />
          </div>
        </Card>
        <Card className="p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">Alertas & Insights</h3>
            <button className="text-xs text-gray-400 border border-[#2A2F38] px-3 py-1 rounded-full hover:text-white transition">
              Ajustar
            </button>
          </div>
          <InsightCard
            title="Atrasos recorrentes as segundas"
            description="Media de 18 minutos"
            color="red"
            progress={72}
          />
          <InsightCard
            title="Almoco acima do limite"
            description="3 dias acima de 1h"
            color="yellow"
            progress={48}
          />
          <InsightCard
            title="Semana com saldo positivo"
            description="+2h45m acumulados"
            color="green"
            progress={84}
          />
        </Card>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[2.2fr_1fr] gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">Tempo de almoco</h3>
            <span className="text-xs text-gray-400 bg-[#2B2F38] px-3 py-1 rounded-full">Media semanal</span>
          </div>
          <div className="h-[220px]">
            <LunchTimeChart />
          </div>
        </Card>
        <Card className="p-4">
          <h3 className="text-sm font-semibold text-white">Resumo rapido</h3>
          <ul className="mt-3 text-sm text-gray-400 space-y-2">
            <li>Entrada media: 08:03</li>
            <li>Saida media: 17:14</li>
            <li>Credito total: +18h02m</li>
            <li>Debito total: -5h22m</li>
          </ul>
        </Card>
      </section>

      <Modal open={open} onClose={() => setOpen(false)} title="Detalhe do dia">
        <div className="space-y-3">
          {dayDetails.map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <span className="text-gray-400">{item.label}</span>
              <span className="text-white">{item.value}</span>
            </div>
          ))}
          <div className="flex gap-2 flex-wrap pt-2">
            <span className="px-3 py-1 rounded-full text-xs border border-red-500 text-red-400">Atraso 6m</span>
            <span className="px-3 py-1 rounded-full text-xs border border-green-500 text-green-400">Credito +22m</span>
            <span className="px-3 py-1 rounded-full text-xs border border-gray-600 text-gray-400">Classificacao: Bom</span>
          </div>
        </div>
      </Modal>
    </PageContainer>
  );
}
