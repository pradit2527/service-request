import { Flame } from "lucide-react";
import { getT } from "@/lib/i18n-server";
import { PRIORITY_LABEL, type Priority } from "@/lib/labels";
import { STATUS_LABEL, STATUS_TONE, type RequestStatus, type Tone } from "@/lib/status";
import { TONE_STYLE } from "@/lib/tone-style";

// The table lives in a pure module so client components can use it too; re-exported for the existing imports.
export { TONE_STYLE };

const PRIORITY_TONE: Record<Priority, Tone> = {
  LOW: "slate",
  MEDIUM: "blue",
  HIGH: "orange",
  URGENT: "red",
};

export function Badge({ tone, dot = false, children }: { tone: Tone; dot?: boolean; children: React.ReactNode }) {
  const style = TONE_STYLE[tone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${style.pill}`}
    >
      {dot && <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden />}
      {children}
    </span>
  );
}

export async function StatusBadge({ status }: { status: RequestStatus }) {
  const t = await getT();
  return (
    <Badge tone={STATUS_TONE[status]} dot>
      {t(STATUS_LABEL[status])}
    </Badge>
  );
}

export async function PriorityBadge({ priority }: { priority: Priority }) {
  const t = await getT();
  return (
    <Badge tone={PRIORITY_TONE[priority]}>
      {priority === "URGENT" && <Flame className="-ml-0.5 h-3 w-3" aria-hidden />}
      {t(PRIORITY_LABEL[priority])}
    </Badge>
  );
}
