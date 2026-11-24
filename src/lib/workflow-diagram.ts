// Layout of the swimlane diagram on the /workflow page. Pure module: only coordinates and labels.
//
// Three lanes, one per person who holds the request (manager, requester, IT team), and one box per status of the
// current workflow. The drawing keeps to the moves people make most often; the full list of status changes is the
// table under it. workflow-diagram.test.ts checks every status has a box and every arrow is a move the system allows.

import { l, type Localized } from "./i18n";
import type { RequestStatus } from "./status";
import type { WorkflowActor } from "./workflow";

export const DIAGRAM_WIDTH = 1210;
export const DIAGRAM_HEIGHT = 500;
/** The column on the left that names each lane. */
export const LANE_LABEL_WIDTH = 120;
export const NODE_WIDTH = 160;
export const NODE_HEIGHT = 62;

export type DiagramLane = { actor: WorkflowActor; y: number; height: number };

// The manager sits on top so the requester's lane is next to the IT team's: the two talk to each other the most.
export const DIAGRAM_LANES: readonly DiagramLane[] = [
  { actor: "MANAGER", y: 0, height: 130 },
  { actor: "REQUESTER", y: 130, height: 130 },
  { actor: "IT", y: 260, height: 240 },
];

export type DiagramNodeId = "start" | "file" | RequestStatus;

/** A box, by its centre. */
export type DiagramNode = { id: DiagramNodeId; x: number; y: number };

export const DIAGRAM_NODES: readonly DiagramNode[] = [
  { id: "start", x: 150, y: 195 },
  { id: "file", x: 280, y: 195 },
  { id: "PENDING_APPROVAL", x: 485, y: 65 },
  { id: "SUBMITTED", x: 690, y: 320 },
  { id: "IN_PROGRESS", x: 900, y: 320 },
  { id: "NEED_INFO", x: 900, y: 195 },
  { id: "ON_HOLD", x: 900, y: 440 },
  // The column on the right holds the three ways a request ends.
  { id: "REJECTED", x: 1110, y: 65 },
  { id: "CANCELLED", x: 1110, y: 195 },
  { id: "COMPLETED", x: 1110, y: 320 },
];

/** main: the path to completion · loop: away from the work and back · exit: closes the request early. */
export type DiagramEdgeKind = "main" | "loop" | "exit";

export type DiagramEdge = {
  from: DiagramNodeId;
  to: DiagramNodeId;
  kind: DiagramEdgeKind;
  /** SVG path data, from the edge of one box to the edge of the other. */
  path: string;
  label?: Localized;
  labelAt?: { x: number; y: number; anchor: "start" | "middle" | "end" };
};

export const DIAGRAM_EDGES: readonly DiagramEdge[] = [
  { from: "start", to: "file", kind: "main", path: "M161,195 L200,195" },
  {
    from: "file",
    to: "PENDING_APPROVAL",
    kind: "main",
    path: "M360,195 C392,195 372,65 405,65",
    label: l("ส่งคำขอ", "ສົ່ງຄຳຂໍ", "Submit"),
    labelAt: { x: 383, y: 134, anchor: "middle" },
  },
  {
    from: "PENDING_APPROVAL",
    to: "SUBMITTED",
    kind: "main",
    path: "M485,96 C485,236 525,320 610,320",
    label: l("อนุมัติ", "ອະນຸມັດ", "Approve"),
    labelAt: { x: 500, y: 200, anchor: "start" },
  },
  {
    from: "SUBMITTED",
    to: "IN_PROGRESS",
    kind: "main",
    path: "M770,320 L820,320",
    label: l("รับงาน", "ຮັບວຽກ", "Take on"),
    labelAt: { x: 795, y: 307, anchor: "middle" },
  },
  {
    from: "IN_PROGRESS",
    to: "COMPLETED",
    kind: "main",
    path: "M980,320 L1030,320",
    label: l("ส่งมอบ", "ສົ່ງມອບ", "Deliver"),
    labelAt: { x: 1005, y: 307, anchor: "middle" },
  },
  {
    from: "IN_PROGRESS",
    to: "NEED_INFO",
    kind: "loop",
    path: "M880,289 L880,226",
    label: l("ขอข้อมูล", "ຂໍຂໍ້ມູນ", "Ask for info"),
    labelAt: { x: 872, y: 262, anchor: "end" },
  },
  {
    from: "NEED_INFO",
    to: "IN_PROGRESS",
    kind: "loop",
    path: "M920,226 L920,289",
    label: l("ผู้ขอตอบ", "ຜູ້ຂໍຕອບ", "Requester replies"),
    labelAt: { x: 928, y: 262, anchor: "start" },
  },
  {
    from: "IN_PROGRESS",
    to: "ON_HOLD",
    kind: "loop",
    path: "M880,351 L880,409",
    label: l("พักงาน", "ພັກວຽກ", "Hold"),
    labelAt: { x: 872, y: 384, anchor: "end" },
  },
  {
    from: "ON_HOLD",
    to: "IN_PROGRESS",
    kind: "loop",
    path: "M920,409 L920,351",
    label: l("ทำต่อ", "ເຮັດຕໍ່", "Resume"),
    labelAt: { x: 928, y: 384, anchor: "start" },
  },
  {
    from: "PENDING_APPROVAL",
    to: "REJECTED",
    kind: "exit",
    path: "M565,65 L1030,65",
    label: l("ไม่อนุมัติ", "ບໍ່ອະນຸມັດ", "Reject"),
    labelAt: { x: 797, y: 54, anchor: "middle" },
  },
  {
    from: "NEED_INFO",
    to: "CANCELLED",
    kind: "exit",
    path: "M980,195 L1030,195",
    label: l("ยกเลิก", "ຍົກເລີກ", "Cancel"),
    labelAt: { x: 1005, y: 182, anchor: "middle" },
  },
];

export const NODE_LABEL: Record<"start" | "file", Localized> = {
  start: l("เริ่ม", "ເລີ່ມ", "Start"),
  file: l("ยื่นคำขอ", "ຍື່ນຄຳຂໍ", "File the request"),
};
