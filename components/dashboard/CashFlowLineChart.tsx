"use client";

import { useState } from "react";
import { Panel } from "@/components/ui/Panel";
import { formatCurrency } from "@/lib/format";

type Point = {
  day: number;
  label: string;
  balance: number;
  income: number;
  expense: number;
  net: number;
};

const width = 680;
const height = 280;
const padding = { top: 28, right: 26, bottom: 42, left: 58 };

function scalePoints(data: Point[]) {
  const values = data.map((point) => point.balance);
  const min = Math.min(0, ...values);
  const max = Math.max(...values, 1);
  const range = Math.max(max - min, 1);
  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;

  return data.map((point, index) => {
    const x = padding.left + (index / Math.max(data.length - 1, 1)) * innerWidth;
    const y = padding.top + (1 - (point.balance - min) / range) * innerHeight;
    return { ...point, x, y };
  });
}

function linePath(points: Array<Point & { x: number; y: number }>) {
  return points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`).join(" ");
}

export function CashFlowLineChart({ data }: { data: Point[] }) {
  const points = scalePoints(data);
  const lastActiveIndex = Math.max(0, points.findLastIndex((point) => point.net !== 0));
  const [activeIndex, setActiveIndex] = useState(lastActiveIndex);
  const active = points[activeIndex] ?? points[lastActiveIndex];
  const path = linePath(points);
  const start = data[0]?.balance ?? 0;
  const end = data[data.length - 1]?.balance ?? 0;
  const peak = data.reduce((highest, point) => Math.max(highest, point.balance), 0);
  const summary = `Cumulative balance starts at ${formatCurrency(start)} and ends at ${formatCurrency(end)}. Peak balance is ${formatCurrency(peak)}.`;
  const labelPoints = points.filter((point) => [1, 8, 15, 22, 31].includes(point.day));
  const activeTone = active.net >= 0 ? "text-income" : "text-expense";

  return (
    <Panel className="liquid-panel-strong overflow-hidden p-0">
      <div className="p-5 pb-3 sm:p-6 sm:pb-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-ink">Cash-flow line</h2>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-muted">Hover or focus the chart to inspect daily balance movement.</p>
          </div>
          <div className="rounded-2xl bg-primary/10 px-3 py-2 text-sm font-bold text-primary">{formatCurrency(end)}</div>
        </div>

        <div className="mt-5 grid gap-3 rounded-3xl border border-line bg-canvas p-4 sm:grid-cols-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted">Day</p>
            <p className="mt-1 text-sm font-bold text-ink">July {active.day}</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted">Balance</p>
            <p className="mt-1 text-sm font-bold text-primary">{formatCurrency(active.balance)}</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted">Daily net</p>
            <p className={`mt-1 text-sm font-bold ${activeTone}`}>{formatCurrency(active.net)}</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted">In / out</p>
            <p className="mt-1 text-sm font-bold text-ink">{formatCurrency(active.income)} / {formatCurrency(active.expense)}</p>
          </div>
        </div>
      </div>

      <div className="px-2 pb-5 sm:px-4 sm:pb-6">
        <svg className="h-auto w-full overflow-visible" viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby="cash-flow-title cash-flow-desc">
          <title id="cash-flow-title">Cumulative cash-flow line chart</title>
          <desc id="cash-flow-desc">{summary}</desc>

          {[0.25, 0.5, 0.75].map((ratio) => {
            const y = padding.top + ratio * (height - padding.top - padding.bottom);
            return <line key={ratio} x1={padding.left} x2={width - padding.right} y1={y} y2={y} className="stroke-line" strokeWidth="1" />;
          })}

          {active ? <line x1={active.x} x2={active.x} y1={padding.top} y2={height - padding.bottom} className="stroke-primary/35" strokeWidth="1.5" strokeDasharray="5 7" /> : null}

          <path d={`${path} L ${width - padding.right} ${height - padding.bottom} L ${padding.left} ${height - padding.bottom} Z`} className="fill-primary/10" />
          <path d={path} pathLength={1} className="chart-line-draw fill-none stroke-primary" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

          {points.map((point, index) => {
            const pointIsActive = index === activeIndex;
            const pointHasMovement = point.net !== 0 || point.day === 1;
            return (
              <g key={point.day}>
                <rect
                  x={point.x - 9}
                  y={padding.top - 4}
                  width="18"
                  height={height - padding.top - padding.bottom + 8}
                  className="fill-transparent focus:outline-none"
                  tabIndex={0}
                  role="button"
                  aria-label={`Show July ${point.day} cash-flow details`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                />
                {pointHasMovement ? (
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={pointIsActive ? "7" : "5.5"}
                    className={pointIsActive ? "fill-primary stroke-surface" : "chart-point-reveal fill-surface stroke-primary"}
                    strokeWidth="3"
                    style={{ animationDelay: `${180 + index * 24}ms` }}
                  />
                ) : null}
              </g>
            );
          })}

          {labelPoints.map((point) => (
            <text key={point.day} x={point.x} y={height - 13} textAnchor="middle" className="fill-muted text-[12px] font-semibold">
              {point.label}
            </text>
          ))}
          <text x={padding.left} y="18" className="fill-muted text-[12px] font-semibold">Balance</text>
        </svg>
      </div>
    </Panel>
  );
}
