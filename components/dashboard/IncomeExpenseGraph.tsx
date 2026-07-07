"use client";

import { useState } from "react";
import { Panel } from "@/components/ui/Panel";
import { formatCurrency } from "@/lib/format";

type DailyFlow = {
  day: number;
  label: string;
  income: number;
  expense: number;
  net: number;
};

const width = 420;
const height = 240;
const padding = { top: 26, right: 18, bottom: 36, left: 34 };

function scaleSeries(data: DailyFlow[], key: "income" | "expense", maxValue: number) {
  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;

  return data.map((point, index) => {
    const x = padding.left + (index / Math.max(data.length - 1, 1)) * innerWidth;
    const y = padding.top + (1 - point[key] / maxValue) * innerHeight;
    return { ...point, x, y, value: point[key] };
  });
}

function linePath(points: Array<DailyFlow & { x: number; y: number; value: number }>) {
  return points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`).join(" ");
}

export function IncomeExpenseGraph({ data }: { data: DailyFlow[] }) {
  const maxValue = Math.max(...data.flatMap((point) => [point.income, point.expense]), 1);
  const incomePoints = scaleSeries(data, "income", maxValue);
  const expensePoints = scaleSeries(data, "expense", maxValue);
  const incomePath = linePath(incomePoints);
  const expensePath = linePath(expensePoints);
  const totalIncome = data.reduce((total, point) => total + point.income, 0);
  const totalExpense = data.reduce((total, point) => total + point.expense, 0);
  const defaultIndex = Math.max(0, data.findLastIndex((point) => point.income > 0 || point.expense > 0));
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  const active = data[activeIndex] ?? data[defaultIndex];
  const activeIncomePoint = incomePoints[activeIndex];

  return (
    <Panel className="liquid-panel overflow-hidden">
      <div>
        <h2 className="text-lg font-bold tracking-tight text-ink">Daily movement</h2>
        <p className="mt-1 text-sm leading-6 text-muted">Hover or focus a day to compare income and expense movement.</p>
      </div>

      <div className="mt-5 grid gap-3 text-sm font-semibold sm:grid-cols-2 lg:grid-cols-1">
        <div className="rounded-2xl bg-income/10 px-3 py-2 text-income">Income · {formatCurrency(totalIncome)}</div>
        <div className="rounded-2xl bg-expense/10 px-3 py-2 text-expense">Expense · {formatCurrency(totalExpense)}</div>
      </div>

      <div className="mt-4 rounded-3xl border border-line bg-canvas p-4">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted">July {active.day}</p>
        <div className="mt-2 grid gap-2 text-sm font-bold">
          <div className="flex justify-between gap-3"><span className="text-income">Income</span><span className="text-ink">{formatCurrency(active.income)}</span></div>
          <div className="flex justify-between gap-3"><span className="text-expense">Expense</span><span className="text-ink">{formatCurrency(active.expense)}</span></div>
          <div className="flex justify-between gap-3 border-t border-line pt-2"><span className="text-muted">Net</span><span className={active.net >= 0 ? "text-income" : "text-expense"}>{formatCurrency(active.net)}</span></div>
        </div>
      </div>

      <svg className="mt-5 h-auto w-full overflow-visible" viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby="movement-title movement-desc">
        <title id="movement-title">Daily income and expense graph</title>
        <desc id="movement-desc">Income total is {formatCurrency(totalIncome)} and expense total is {formatCurrency(totalExpense)} for the selected month.</desc>

        {[0.25, 0.5, 0.75].map((ratio) => {
          const y = padding.top + ratio * (height - padding.top - padding.bottom);
          return <line key={ratio} x1={padding.left} x2={width - padding.right} y1={y} y2={y} className="stroke-line" strokeWidth="1" />;
        })}

        {activeIncomePoint ? <line x1={activeIncomePoint.x} x2={activeIncomePoint.x} y1={padding.top} y2={height - padding.bottom} className="stroke-primary/35" strokeWidth="1.25" strokeDasharray="5 7" /> : null}

        <path d={incomePath} pathLength={1} className="chart-line-draw fill-none stroke-income" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d={expensePath} pathLength={1} className="chart-line-draw fill-none stroke-expense" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" style={{ animationDelay: "90ms" }} />

        {data.map((point, index) => {
          const incomePoint = incomePoints[index];
          const expensePoint = expensePoints[index];
          const isActive = index === activeIndex;
          const hasMovement = point.income > 0 || point.expense > 0;

          return (
            <g key={point.day}>
              <rect
                x={incomePoint.x - 7}
                y={padding.top - 4}
                width="14"
                height={height - padding.top - padding.bottom + 8}
                className="fill-transparent focus:outline-none"
                tabIndex={0}
                role="button"
                aria-label={`Show July ${point.day} income and expense details`}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
              />
              {hasMovement ? (
                <>
                  {point.income > 0 ? <circle cx={incomePoint.x} cy={incomePoint.y} r={isActive ? "5.5" : "4"} className={isActive ? "fill-income stroke-surface" : "chart-point-reveal fill-income"} strokeWidth="2.5" style={{ animationDelay: `${220 + index * 24}ms` }} /> : null}
                  {point.expense > 0 ? <circle cx={expensePoint.x} cy={expensePoint.y} r={isActive ? "5.5" : "4"} className={isActive ? "fill-expense stroke-surface" : "chart-point-reveal fill-expense"} strokeWidth="2.5" style={{ animationDelay: `${250 + index * 24}ms` }} /> : null}
                </>
              ) : null}
            </g>
          );
        })}

        {[1, 10, 20, 31].map((day) => {
          const point = incomePoints[day - 1];
          return point ? (
            <text key={day} x={point.x} y={height - 11} textAnchor="middle" className="fill-muted text-[11px] font-semibold">
              {point.label}
            </text>
          ) : null;
        })}
      </svg>
    </Panel>
  );
}
