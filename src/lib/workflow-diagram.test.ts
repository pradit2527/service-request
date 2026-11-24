import { describe, expect, it } from "vitest";
import { CURRENT_STATUSES, type RequestStatus } from "./status";
import { leadsTo, workflowTransitions } from "./workflow";
import {
  DIAGRAM_EDGES,
  DIAGRAM_HEIGHT,
  DIAGRAM_LANES,
  DIAGRAM_NODES,
  DIAGRAM_WIDTH,
  LANE_LABEL_WIDTH,
  NODE_HEIGHT,
  NODE_WIDTH,
} from "./workflow-diagram";

const isStatus = (id: string): id is RequestStatus => (CURRENT_STATUSES as readonly string[]).includes(id);

describe("workflow diagram", () => {
  it("has one box for every status of the current workflow", () => {
    const statuses = DIAGRAM_NODES.map((node) => node.id).filter(isStatus);
    expect([...statuses].sort()).toEqual([...CURRENT_STATUSES].sort());
    expect(new Set(DIAGRAM_NODES.map((node) => node.id)).size).toBe(DIAGRAM_NODES.length);
  });

  it("only draws arrows the system really allows", () => {
    const moves = workflowTransitions();
    for (const edge of DIAGRAM_EDGES.filter((e) => isStatus(e.from) && isStatus(e.to))) {
      expect(moves.some((move) => move.from === edge.from && move.to === edge.to), `${edge.from} → ${edge.to}`).toBe(true);
    }
  });

  it("draws the main path to completion without a gap", () => {
    const main = DIAGRAM_EDGES.filter((edge) => edge.kind === "main").map((edge) => [edge.from, edge.to]);
    expect(main).toEqual([
      ["start", "file"],
      ["file", "PENDING_APPROVAL"],
      ["PENDING_APPROVAL", "SUBMITTED"],
      ["SUBMITTED", "IN_PROGRESS"],
      ["IN_PROGRESS", "COMPLETED"],
    ]);
  });

  it("gives every status that is not an ending a way forward on the drawing", () => {
    for (const status of CURRENT_STATUSES.filter((s) => leadsTo(s).length > 0)) {
      expect(DIAGRAM_EDGES.some((edge) => edge.from === status), status).toBe(true);
    }
  });

  it("keeps every box inside its lane, clear of the lane names and of the other boxes", () => {
    for (const node of DIAGRAM_NODES.filter((n) => n.id !== "start")) {
      const left = node.x - NODE_WIDTH / 2;
      const top = node.y - NODE_HEIGHT / 2;
      expect(left, node.id).toBeGreaterThanOrEqual(LANE_LABEL_WIDTH);
      expect(left + NODE_WIDTH, node.id).toBeLessThanOrEqual(DIAGRAM_WIDTH);
      const lane = DIAGRAM_LANES.find((l) => node.y >= l.y && node.y < l.y + l.height);
      expect(lane, node.id).toBeDefined();
      expect(top, node.id).toBeGreaterThanOrEqual(lane!.y);
      expect(top + NODE_HEIGHT, node.id).toBeLessThanOrEqual(lane!.y + lane!.height);
    }
    const boxes = DIAGRAM_NODES.filter((n) => n.id !== "start");
    for (const a of boxes) {
      for (const b of boxes) {
        if (a === b) continue;
        const apart = Math.abs(a.x - b.x) >= NODE_WIDTH || Math.abs(a.y - b.y) >= NODE_HEIGHT;
        expect(apart, `${a.id} overlaps ${b.id}`).toBe(true);
      }
    }
    const last = DIAGRAM_LANES[DIAGRAM_LANES.length - 1];
    expect(last.y + last.height).toBe(DIAGRAM_HEIGHT);
  });

  it("puts the people who hold the request in their own lane", () => {
    const laneOf = (id: string) => {
      const node = DIAGRAM_NODES.find((n) => n.id === id)!;
      return DIAGRAM_LANES.find((l) => node.y >= l.y && node.y < l.y + l.height)!.actor;
    };
    expect(laneOf("PENDING_APPROVAL")).toBe("MANAGER");
    expect(laneOf("NEED_INFO")).toBe("REQUESTER");
    expect(laneOf("file")).toBe("REQUESTER");
    expect(laneOf("SUBMITTED")).toBe("IT");
    expect(laneOf("IN_PROGRESS")).toBe("IT");
    expect(laneOf("ON_HOLD")).toBe("IT");
  });
});
