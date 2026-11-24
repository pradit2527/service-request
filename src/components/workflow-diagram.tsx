"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Ban, CircleCheckBig, CircleX, Pause, Send, ShieldCheck, Timer, UserRound, Users, type LucideIcon } from "lucide-react";
import { useLang, useT } from "@/components/lang-provider";
import { formatNumber } from "@/lib/labels";
import { STATUS_LABEL, STATUS_TONE, isClosed, type RequestStatus } from "@/lib/status";
import { TONE_STYLE } from "@/lib/tone-style";
import { ACTOR_LABEL, SLA_CLOCK_LABEL, slaClock, type WorkflowActor } from "@/lib/workflow";
import {
  DIAGRAM_HEIGHT,
  DIAGRAM_LANES,
  LANE_LABEL_WIDTH,
  MIN_LAYOUT_WIDTH,
  NODE_LABEL,
  START_RADIUS,
  diagramLayout,
  type DiagramEdge,
} from "@/lib/workflow-diagram";

const LANE_STYLE: Record<WorkflowActor, { fill: string; label: string; icon: LucideIcon; text: string }> = {
  MANAGER: { fill: "#eef2ff", label: "#e0e7ff", icon: ShieldCheck, text: "text-indigo-700" },
  REQUESTER: { fill: "#f0f9ff", label: "#e0f2fe", icon: UserRound, text: "text-sky-700" },
  IT: { fill: "#f5f3ff", label: "#ede9fe", icon: Users, text: "text-violet-700" },
};

const END_ICON: Partial<Record<RequestStatus, LucideIcon>> = { COMPLETED: CircleCheckBig, REJECTED: CircleX, CANCELLED: Ban };

const COLOR = { main: "#6366f1", loop: "#f59e0b", reject: "#ef4444", cancel: "#94a3b8" } as const;
type EdgeColor = keyof typeof COLOR;

function edgeColor(edge: DiagramEdge): EdgeColor {
  if (edge.kind === "main") return "main";
  if (edge.kind === "loop") return "loop";
  return edge.to === "REJECTED" ? "reject" : "cancel";
}

// Light dots running along the main path; still for anyone who asks the system for reduced motion.
const STYLES = `
@keyframes wf-flow { to { stroke-dashoffset: -27; } }
@keyframes wf-pulse { 0% { r: 11px; opacity: .55; } 100% { r: 24px; opacity: 0; } }
.wf-flow { animation: wf-flow 1.1s linear infinite; }
.wf-pulse { animation: wf-pulse 2s ease-out infinite; }
@media (prefers-reduced-motion: reduce) { .wf-flow, .wf-pulse { animation: none; } .wf-flow { display: none; } }
`;

/** The narrowest the drawing gets before its frame scrolls sideways instead (a phone). */
const MIN_FRAME_WIDTH = 880;

/**
 * The workflow as a swimlane diagram: who holds the request (lanes), each status (boxes, with how many requests are
 * in it now and what the SLA clock does), and the moves between them. Each status box opens the request list
 * filtered to that status.
 *
 * It measures its frame and lays the columns out over the whole width, so it fills the card on a wide screen while
 * boxes and text keep their size. On a narrower frame the drawing is scaled down, and on a phone it scrolls sideways.
 */
export function WorkflowDiagram({ counts }: { counts: Record<RequestStatus, number> }) {
  const t = useT();
  const lang = useLang();
  const frame = useRef<HTMLDivElement>(null);
  const [frameWidth, setFrameWidth] = useState<number | null>(null);

  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    const measure = () => setFrameWidth(element.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const layout = useMemo(() => diagramLayout(frameWidth ?? MIN_LAYOUT_WIDTH), [frameWidth]);

  return (
    <div ref={frame} className="overflow-x-auto">
      <div style={{ minWidth: MIN_FRAME_WIDTH }}>
        <svg
          viewBox={`0 0 ${layout.width} ${DIAGRAM_HEIGHT}`}
          className={`block h-auto w-full transition-opacity duration-300 ${frameWidth === null ? "opacity-0" : "opacity-100"}`}
          role="group"
          aria-label={t("แผนภาพ Workflow ของคำขอบริการ", "ແຜນພາບ Workflow ຂອງຄຳຂໍບໍລິການ", "Service request workflow diagram")}
          fontFamily="inherit"
        >
          <style>{STYLES}</style>
          <defs>
            {(Object.keys(COLOR) as EdgeColor[]).map((key) => (
              <marker key={key} id={`wf-arrow-${key}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0,0 L10,5 L0,10 Z" fill={COLOR[key]} />
              </marker>
            ))}
            <linearGradient id="wf-start" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#6366f1" />
              <stop offset="1" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>

          {/* Lanes */}
          {DIAGRAM_LANES.map((lane, index) => {
            const style = LANE_STYLE[lane.actor];
            const Icon = style.icon;
            return (
              <g key={lane.actor}>
                <rect x={0} y={lane.y} width={layout.width} height={lane.height} fill={style.fill} fillOpacity={0.55} />
                <rect x={0} y={lane.y} width={LANE_LABEL_WIDTH} height={lane.height} fill={style.label} fillOpacity={0.7} />
                {index > 0 && <line x1={0} x2={layout.width} y1={lane.y} y2={lane.y} stroke="#e2e8f0" strokeDasharray="4 4" />}
                <foreignObject x={8} y={lane.y} width={LANE_LABEL_WIDTH - 16} height={lane.height}>
                  <div className={`flex h-full flex-col items-center justify-center gap-1.5 text-center ${style.text}`}>
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white shadow-sm">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="text-xs leading-tight font-semibold">{t(ACTOR_LABEL[lane.actor])}</span>
                  </div>
                </foreignObject>
              </g>
            );
          })}

          {/* Arrows, under the boxes */}
          {layout.edges.map((edge) => {
            const color = edgeColor(edge);
            return (
              <g key={`${edge.from}-${edge.to}`}>
                <path
                  d={edge.path}
                  fill="none"
                  stroke={COLOR[color]}
                  strokeWidth={edge.kind === "main" ? 2.25 : 1.75}
                  strokeDasharray={edge.kind === "main" ? undefined : "6 5"}
                  strokeLinecap="round"
                  markerEnd={`url(#wf-arrow-${color})`}
                />
                {edge.kind === "main" && (
                  <path d={edge.path} fill="none" stroke="#fff" strokeWidth={2.25} strokeLinecap="round" strokeDasharray="1 26" className="wf-flow" />
                )}
                {edge.label && edge.labelAt && (
                  <text
                    x={edge.labelAt.x}
                    y={edge.labelAt.y}
                    textAnchor={edge.labelAt.anchor}
                    fontSize={11.5}
                    fontWeight={600}
                    fill={color === "cancel" ? "#64748b" : COLOR[color]}
                    stroke="#fff"
                    strokeWidth={4}
                    strokeLinejoin="round"
                    paintOrder="stroke"
                  >
                    {t(edge.label)}
                  </text>
                )}
              </g>
            );
          })}

          {/* Boxes */}
          {layout.nodes.map((node) => {
            if (node.id === "start") {
              return (
                <g key={node.id}>
                  <circle cx={node.x} cy={node.y} r={START_RADIUS} fill="#6366f1" className="wf-pulse" />
                  <circle cx={node.x} cy={node.y} r={START_RADIUS} fill="url(#wf-start)" stroke="#fff" strokeWidth={3} />
                  <text x={node.x} y={node.y + 30} textAnchor="middle" fontSize={11.5} fontWeight={600} fill="#475569">
                    {t(NODE_LABEL.start)}
                  </text>
                </g>
              );
            }

            const x = node.x - node.width / 2;
            const y = node.y - node.height / 2;

            if (node.id === "file") {
              return (
                <foreignObject key={node.id} x={x} y={y} width={node.width} height={node.height}>
                  <Link
                    href="/requests/new"
                    className="flex h-full items-center gap-2.5 rounded-xl bg-linear-to-br from-indigo-500 to-violet-500 px-3 text-white shadow-md shadow-indigo-500/25 transition hover:from-indigo-400 hover:to-violet-400"
                  >
                    <Send className="h-4 w-4 shrink-0" aria-hidden />
                    <span className="text-[13px] leading-tight font-semibold">{t(NODE_LABEL.file)}</span>
                  </Link>
                </foreignObject>
              );
            }

            const status = node.id;
            const tone = TONE_STYLE[STATUS_TONE[status]];
            const clock = slaClock(status);
            const count = formatNumber(counts[status], lang);

            if (isClosed(status)) {
              const Icon = END_ICON[status] ?? Ban;
              return (
                <foreignObject key={node.id} x={x} y={y} width={node.width} height={node.height}>
                  <Link
                    href={`/requests?status=${status}`}
                    className={`flex h-full items-center gap-2.5 rounded-full border-2 border-white px-3.5 shadow-sm ring-1 ring-slate-200 ring-inset transition hover:shadow-md ${tone.soft}`}
                  >
                    <Icon className={`h-5 w-5 shrink-0 ${tone.text}`} aria-hidden />
                    <span className="min-w-0 flex-1">
                      <span className={`block text-[12.5px] leading-tight font-semibold ${tone.text}`}>{t(STATUS_LABEL[status])}</span>
                      <span className="mt-0.5 block text-[10.5px] text-slate-500">
                        {count} {t("คำขอ", "ຄຳຂໍ", counts[status] === 1 ? "request" : "requests")}
                      </span>
                    </span>
                  </Link>
                </foreignObject>
              );
            }

            const ClockIcon = clock === "paused" ? Pause : Timer;
            return (
              <foreignObject key={node.id} x={x} y={y} width={node.width} height={node.height}>
                <Link
                  href={`/requests?status=${status}`}
                  className="relative flex h-full flex-col justify-center overflow-hidden rounded-xl border border-slate-200 bg-white pr-2.5 pl-3.5 shadow-sm transition hover:border-indigo-200 hover:shadow-md"
                >
                  <span className={`absolute inset-y-0 left-0 w-1 ${tone.dot}`} aria-hidden />
                  <span className="flex items-start justify-between gap-1.5">
                    <span className="text-[12.5px] leading-tight font-semibold text-slate-800">{t(STATUS_LABEL[status])}</span>
                    <span className={`shrink-0 rounded-full px-1.5 py-px text-[10.5px] font-semibold tabular-nums ${tone.soft} ${tone.text}`}>{count}</span>
                  </span>
                  <span className={`mt-1 flex items-center gap-1 text-[10.5px] font-medium ${clock === "paused" ? "text-amber-600" : "text-emerald-600"}`}>
                    <ClockIcon className="h-3 w-3" aria-hidden />
                    {t(SLA_CLOCK_LABEL[clock])}
                  </span>
                </Link>
              </foreignObject>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
