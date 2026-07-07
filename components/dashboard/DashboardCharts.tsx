import { CashFlowLineChart } from "./CashFlowLineChart";
import { IncomeExpenseGraph } from "./IncomeExpenseGraph";
import type { getCumulativeBalanceSeries, getDailyFlow } from "@/lib/finance";

type CashFlowData = ReturnType<typeof getCumulativeBalanceSeries>;
type DailyFlowData = ReturnType<typeof getDailyFlow>;

export function DashboardCharts({ cashFlow, dailyFlow }: { cashFlow: CashFlowData; dailyFlow: DailyFlowData }) {
  return (
    <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-stretch" aria-label="Dashboard financial graphs">
      <CashFlowLineChart data={cashFlow} />
      <IncomeExpenseGraph data={dailyFlow} />
    </section>
  );
}
