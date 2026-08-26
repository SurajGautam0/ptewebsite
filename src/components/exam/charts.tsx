import type { ReactNode } from "react";
import type { ChartData } from "@/lib/pte/types";

const PALETTE = ["#1b2a41", "#6b8499", "#9a6b2f", "#2f6b4f", "#8a847a"];

export function ExamChart({ data }: { data: ChartData }) {
  if (data.kind === "bar") return <BarChart data={data} />;
  if (data.kind === "line") return <LineChart data={data} />;
  if (data.kind === "pie") return <PieChart data={data} />;
  if (data.kind === "process") return <ProcessChart data={data} />;
  if (data.kind === "table") return <TableChart data={data} />;
  return null;
}

function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-lg bg-paper-2 shadow-[var(--shadow-border)]">
      <figcaption className="border-b border-line px-4 py-2.5 font-display text-sm font-medium text-fg">
        {title}
      </figcaption>
      <div className="px-3 py-4">{children}</div>
    </figure>
  );
}

function BarChart({ data }: { data: ChartData }) {
  const cats = data.categories ?? [];
  const series = data.series ?? [];
  const max = Math.max(1, ...series.flatMap((s) => s.values));
  const w = Math.max(420, cats.length * 72 + 56);
  const h = 220;
  const plotL = 40;
  const plotB = 36;
  const plotH = h - plotB - 16;
  const plotW = w - plotL - 12;
  return (
    <Frame title={data.title}>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full" role="img" aria-label={data.title}>
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = 16 + plotH * (1 - t);
          return (
            <g key={t}>
              <line x1={plotL} x2={w - 8} y1={y} y2={y} stroke="#e7e1d6" strokeWidth="1" />
              <text x={plotL - 6} y={y + 3} textAnchor="end" fontSize="10" fill="#8a847a">
                {Math.round(max * t)}
              </text>
            </g>
          );
        })}
        {cats.map((c, i) => {
          const gw = plotW / cats.length;
          const x0 = plotL + i * gw;
          return (
            <g key={c}>
              {series.map((s, si) => {
                const bw = Math.min(16, (gw - 16) / series.length);
                const x = x0 + 10 + si * (bw + 3);
                const val = s.values[i] ?? 0;
                const bh = (val / max) * plotH;
                const y = 16 + plotH - bh;
                return (
                  <rect key={s.name} x={x} y={y} width={bw} height={bh} fill={PALETTE[si % PALETTE.length]} rx="1" />
                );
              })}
              <text x={x0 + gw / 2} y={h - 12} textAnchor="middle" fontSize="11" fill="#5c5852">
                {c}
              </text>
            </g>
          );
        })}
      </svg>
      <Legend series={series.map((s) => s.name)} />
    </Frame>
  );
}

function LineChart({ data }: { data: ChartData }) {
  const cats = data.categories ?? [];
  const series = data.series ?? [];
  const max = Math.max(1, ...series.flatMap((s) => s.values));
  const w = 480;
  const h = 220;
  const plotL = 40;
  const plotT = 16;
  const plotW = w - plotL - 16;
  const plotH = h - 48;
  const xAt = (i: number) => plotL + (cats.length <= 1 ? plotW / 2 : (i / (cats.length - 1)) * plotW);
  const yAt = (v: number) => plotT + plotH * (1 - v / max);
  return (
    <Frame title={data.title}>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full" role="img" aria-label={data.title}>
        {cats.map((c, i) => (
          <text key={c} x={xAt(i)} y={h - 12} textAnchor="middle" fontSize="11" fill="#5c5852">
            {c}
          </text>
        ))}
        {series.map((s, si) => {
          const d = s.values.map((v, i) => `${i === 0 ? "M" : "L"} ${xAt(i)} ${yAt(v)}`).join(" ");
          return (
            <g key={s.name}>
              <path d={d} fill="none" stroke={PALETTE[si % PALETTE.length]} strokeWidth="2.2" />
              {s.values.map((v, i) => (
                <circle key={i} cx={xAt(i)} cy={yAt(v)} r="3.2" fill={PALETTE[si % PALETTE.length]} />
              ))}
            </g>
          );
        })}
      </svg>
      <Legend series={series.map((s) => s.name)} />
    </Frame>
  );
}

function PieChart({ data }: { data: ChartData }) {
  const slices = data.slices ?? [];
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  const cx = 110;
  const cy = 110;
  const r = 78;
  let angle = -Math.PI / 2;
  const paths = slices.map((sl, i) => {
    const a = (sl.value / total) * Math.PI * 2;
    const x1 = cx + r * Math.cos(angle);
    const y1 = cy + r * Math.sin(angle);
    angle += a;
    const x2 = cx + r * Math.cos(angle);
    const y2 = cy + r * Math.sin(angle);
    const large = a > Math.PI ? 1 : 0;
    return { sl, i, d: `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z` };
  });
  return (
    <Frame title={data.title}>
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <svg viewBox="0 0 220 220" className="size-52" role="img" aria-label={data.title}>
          {paths.map((p) => (
            <path key={p.sl.name} d={p.d} fill={PALETTE[p.i % PALETTE.length]} />
          ))}
        </svg>
        <ul className="space-y-1.5 text-sm">
          {slices.map((s, i) => (
            <li key={s.name} className="flex items-center gap-2 text-fg-muted">
              <span className="size-2.5 rounded-sm" style={{ background: PALETTE[i % PALETTE.length] }} />
              {s.name} · {s.value}%
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

function ProcessChart({ data }: { data: ChartData }) {
  const steps = data.steps ?? [];
  return (
    <Frame title={data.title}>
      <ol className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        {steps.map((step, i) => (
          <li key={step} className="flex items-center gap-2">
            <span className="inline-flex h-10 items-center rounded-md bg-navy px-3 text-sm font-medium text-on-ink">
              {i + 1}. {step}
            </span>
            {i < steps.length - 1 ? <span className="hidden text-steel sm:inline">→</span> : null}
          </li>
        ))}
      </ol>
    </Frame>
  );
}

function TableChart({ data }: { data: ChartData }) {
  const table = data.table;
  if (!table) return null;
  return (
    <Frame title={data.title}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-80 text-left text-sm">
          <thead>
            <tr className="border-b border-line">
              {table.headers.map((h) => (
                <th key={h} className="px-2 py-2 font-medium text-fg">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, i) => (
              <tr key={i} className="border-b border-line/60">
                {row.map((c, j) => (
                  <td key={j} className="px-2 py-2 text-fg-muted">
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  );
}

function Legend({ series }: { series: string[] }) {
  if (!series.length) return null;
  return (
    <ul className="mt-2 flex flex-wrap gap-3 px-1 text-xs text-fg-muted">
      {series.map((s, i) => (
        <li key={s} className="flex items-center gap-1.5">
          <span className="size-2 rounded-sm" style={{ background: PALETTE[i % PALETTE.length] }} />
          {s}
        </li>
      ))}
    </ul>
  );
}
