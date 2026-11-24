// Layout of the swimlane diagram on the /workflow page. Pure module: only geometry and labels.
//
// Three lanes, one per person who holds the request (manager, requester, IT team), and one box per status of the
// current workflow. The drawing keeps to the moves people make most often; the full list of status changes is the
// table under it. workflow-diagram.test.ts checks every status has a box and every arrow is a move the system allows.
//
// diagramLayout(width) spreads the columns over the width it is given, so the drawing fills its frame on a wide
// screen while the boxes and the text keep their size. Below MIN_LAYOUT_WIDTH the layout stays at that width and the
// drawing is scaled down as a whole instead.

import { l, type Localized } from "./i18n";
import type { RequestStatus } from "./status";
import type { WorkflowActor } from "./workflow";

/** The narrowest layout: below it the columns would touch, so the whole drawing is scaled down instead. */
export const MIN_LAYOUT_WIDTH = 1210;
export const DIAGRAM_HEIGHT = 500;
/** The column on the left that names each lane. */
export const LANE_LABEL_WIDTH = 120;
export const NODE_HEIGHT = 62;
export const START_RADIUS = 11;

export type DiagramLane = { actor: WorkflowActor; y: number; height: number };

// The manager sits on top so the requester's lane is next to the IT team's: the two talk to each other the most.
export const DIAGRAM_LANES: readonly DiagramLane[] = [
  { actor: "MANAGER", y: 0, height: 130 },
  { actor: "REQUESTER", y: 130, height: 130 },
  { actor: "IT", y: 260, height: 240 },
];

export type DiagramNodeId = "start" | "file" | RequestStatus;

/** The columns, left to right: start, filing, approval, the IT queue, the work, and the three ways a request ends. */
type Column = 0 | 1 | 2 | 3 | 4 | 5;

const NODE_PLACES: readonly { id: DiagramNodeId; column: Column; y: number }[] = [
  { id: "start", column: 0, y: 195 },
  { id: "file", column: 1, y: 195 },
  { id: "PENDING_APPROVAL", column: 2, y: 65 },
  { id: "SUBMITTED", column: 3, y: 320 },
  { id: "IN_PROGRESS", column: 4, y: 320 },
  { id: "NEED_INFO", column: 4, y: 195 },
  { id: "ON_HOLD", column: 4, y: 440 },
  { id: "REJECTED", column: 5, y: 65 },
  { id: "CANCELLED", column: 5, y: 195 },
  { id: "COMPLETED", column: 5, y: 320 },
];

/** main: the path to completion · loop: away from the work and back · exit: closes the request early. */
export type DiagramEdgeKind = "main" | "loop" | "exit";

/**
 * How an arrow runs: "across" from the right side of one box to the left side of the next (straight when they are
 * level, an S-curve otherwise), "drop" from the bottom of a box down and round into the left side of a lower one, or
 * "vertical" between two boxes of the same column, `offset` pixels from their centre so a pair of arrows can run
 * side by side.
 */
type Route = { type: "across" } | { type: "drop" } | { type: "vertical"; offset: number };

const EDGE_SPECS: readonly { from: DiagramNodeId; to: DiagramNodeId; kind: DiagramEdgeKind; route: Route; label?: Localized }[] = [
  { from: "start", to: "file", kind: "main", route: { type: "across" } },
  { from: "file", to: "PENDING_APPROVAL", kind: "main", route: { type: "across" }, label: l("ส่งคำขอ", "ສົ່ງຄຳຂໍ", "Submit") },
  { from: "PENDING_APPROVAL", to: "SUBMITTED", kind: "main", route: { type: "drop" }, label: l("อนุมัติ", "ອະນຸມັດ", "Approve") },
  { from: "SUBMITTED", to: "IN_PROGRESS", kind: "main", route: { type: "across" }, label: l("รับงาน", "ຮັບວຽກ", "Take on") },
  { from: "IN_PROGRESS", to: "COMPLETED", kind: "main", route: { type: "across" }, label: l("ส่งมอบ", "ສົ່ງມອບ", "Deliver") },
  { from: "IN_PROGRESS", to: "NEED_INFO", kind: "loop", route: { type: "vertical", offset: -20 }, label: l("ขอข้อมูล", "ຂໍຂໍ້ມູນ", "Ask for info") },
  { from: "NEED_INFO", to: "IN_PROGRESS", kind: "loop", route: { type: "vertical", offset: 20 }, label: l("ผู้ขอตอบ", "ຜູ້ຂໍຕອບ", "Requester replies") },
  { from: "IN_PROGRESS", to: "ON_HOLD", kind: "loop", route: { type: "vertical", offset: -20 }, label: l("พักงาน", "ພັກວຽກ", "Hold") },
  { from: "ON_HOLD", to: "IN_PROGRESS", kind: "loop", route: { type: "vertical", offset: 20 }, label: l("ทำต่อ", "ເຮັດຕໍ່", "Resume") },
  { from: "PENDING_APPROVAL", to: "REJECTED", kind: "exit", route: { type: "across" }, label: l("ไม่อนุมัติ", "ບໍ່ອະນຸມັດ", "Reject") },
  { from: "NEED_INFO", to: "CANCELLED", kind: "exit", route: { type: "across" }, label: l("ยกเลิก", "ຍົກເລີກ", "Cancel") },
];

export const NODE_LABEL: Record<"start" | "file", Localized> = {
  start: l("เริ่ม", "ເລີ່ມ", "Start"),
  file: l("ยื่นคำขอ", "ຍື່ນຄຳຂໍ", "File the request"),
};

/** A box (or, for "start", the circle), by its centre and size. */
export type DiagramNode = { id: DiagramNodeId; x: number; y: number; width: number; height: number };

export type DiagramEdge = {
  from: DiagramNodeId;
  to: DiagramNodeId;
  kind: DiagramEdgeKind;
  /** SVG path data, from the edge of one box to the edge of the other. */
  path: string;
  label?: Localized;
  labelAt?: { x: number; y: number; anchor: "start" | "middle" | "end" };
};

export type DiagramLayout = { width: number; height: number; nodes: DiagramNode[]; edges: DiagramEdge[] };

const round = (value: number) => Math.round(value * 10) / 10;

/** The layout for a frame `frameWidth` pixels wide (never narrower than MIN_LAYOUT_WIDTH). */
export function diagramLayout(frameWidth: number): DiagramLayout {
  const width = Math.max(MIN_LAYOUT_WIDTH, Math.round(frameWidth));
  // Boxes grow a little on a wide frame, up to a width the labels never need more than.
  const nodeWidth = Math.round(Math.min(196, Math.max(160, width * 0.115)));

  const startX = LANE_LABEL_WIDTH + 32;
  const firstX = startX + START_RADIUS + 44 + nodeWidth / 2;
  const lastX = width - 28 - nodeWidth / 2;
  const step = (lastX - firstX) / 4;
  const columnX = (column: Column) => (column === 0 ? startX : firstX + (column - 1) * step);

  const nodes: DiagramNode[] = NODE_PLACES.map((place) =>
    place.id === "start"
      ? { id: place.id, x: startX, y: place.y, width: START_RADIUS * 2, height: START_RADIUS * 2 }
      : { id: place.id, x: round(columnX(place.column)), y: place.y, width: nodeWidth, height: NODE_HEIGHT },
  );
  const byId = new Map(nodes.map((node) => [node.id, node]));

  const edges: DiagramEdge[] = EDGE_SPECS.map((spec) => {
    const a = byId.get(spec.from)!;
    const b = byId.get(spec.to)!;
    const aRight = a.x + a.width / 2;
    const bLeft = b.x - b.width / 2;
    let path: string;
    let labelAt: DiagramEdge["labelAt"];

    if (spec.route.type === "across" && a.y === b.y) {
      path = `M${round(aRight)},${a.y} L${round(bLeft)},${b.y}`;
      labelAt = { x: round((aRight + bLeft) / 2), y: a.y - 12, anchor: "middle" };
    } else if (spec.route.type === "across") {
      const bend = (bLeft - aRight) / 2;
      path = `M${round(aRight)},${a.y} C${round(aRight + bend)},${a.y} ${round(bLeft - bend)},${b.y} ${round(bLeft)},${b.y}`;
      labelAt = { x: round((aRight + bLeft) / 2 + 8), y: round((a.y + b.y) / 2 + 4), anchor: "start" };
    } else if (spec.route.type === "drop") {
      const top = a.y + a.height / 2;
      const turn = top + (b.y - top) * 0.62;
      path = `M${a.x},${top} C${a.x},${round(turn)} ${round(a.x + (bLeft - a.x) * 0.3)},${b.y} ${round(bLeft)},${b.y}`;
      labelAt = { x: round(a.x + 12), y: round(top + (b.y - top) * 0.42), anchor: "start" };
    } else {
      const x = round(a.x + spec.route.offset);
      const down = b.y > a.y;
      const from = down ? a.y + a.height / 2 : a.y - a.height / 2;
      const to = down ? b.y - b.height / 2 : b.y + b.height / 2;
      path = `M${x},${from} L${x},${to}`;
      const left = spec.route.offset < 0;
      labelAt = { x: round(x + (left ? -8 : 8)), y: round((from + to) / 2 + 4), anchor: left ? "end" : "start" };
    }

    return { from: spec.from, to: spec.to, kind: spec.kind, path, label: spec.label, labelAt: spec.label ? labelAt : undefined };
  });

  return { width, height: DIAGRAM_HEIGHT, nodes, edges };
}
