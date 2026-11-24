import { describe, expect, it } from "vitest";
import { CURRENT_STATUSES, type RequestStatus } from "./status";
import { leadsTo, workflowTransitions } from "./workflow";
import { DIAGRAM_HEIGHT, DIAGRAM_LANES, LANE_LABEL_WIDTH, MIN_LAYOUT_WIDTH, diagramLayout } from "./workflow-diagram";

const isStatus = (id: string): id is RequestStatus => (CURRENT_STATUSES as readonly string[]).includes(id);

// A laptop, the widest a 1080p screen gives the card, and a 2K screen.
const WIDTHS = [MIN_LAYOUT_WIDTH, 1632, 2300];

describe("workflow diagram", () => {
  const layout = diagramLayout(MIN_LAYOUT_WIDTH);

  it("has one box for every status of the current workflow", () => {
    const statuses = layout.nodes.map((node) => node.id).filter(isStatus);
    expect([...statuses].sort()).toEqual([...CURRENT_STATUSES].sort());
    expect(new Set(layout.nodes.map((node) => node.id)).size).toBe(layout.nodes.length);
  });

  it("only draws arrows the system really allows", () => {
    const moves = workflowTransitions();
    for (const edge of layout.edges.filter((e) => isStatus(e.from) && isStatus(e.to))) {
      expect(moves.some((move) => move.from === edge.from && move.to === edge.to), `${edge.from} → ${edge.to}`).toBe(true);
    }
  });

  it("draws the main path to completion without a gap", () => {
    const main = layout.edges.filter((edge) => edge.kind === "main").map((edge) => [edge.from, edge.to]);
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
      expect(layout.edges.some((edge) => edge.from === status), status).toBe(true);
    }
  });

  it("never lays out narrower than the minimum: a smaller frame scales the drawing instead", () => {
    expect(diagramLayout(600).width).toBe(MIN_LAYOUT_WIDTH);
    expect(diagramLayout(1700).width).toBe(1700);
  });

  for (const width of WIDTHS) {
    it(`fills a ${width} px frame with every box inside its lane and clear of the others`, () => {
      const { nodes, width: drawn } = diagramLayout(width);
      const boxes = nodes.filter((n) => n.id !== "start");
      for (const node of boxes) {
        const left = node.x - node.width / 2;
        const top = node.y - node.height / 2;
        expect(left, node.id).toBeGreaterThanOrEqual(LANE_LABEL_WIDTH);
        expect(left + node.width, node.id).toBeLessThanOrEqual(drawn);
        const lane = DIAGRAM_LANES.find((l) => node.y >= l.y && node.y < l.y + l.height)!;
        expect(top, node.id).toBeGreaterThanOrEqual(lane.y);
        expect(top + node.height, node.id).toBeLessThanOrEqual(lane.y + lane.height);
      }
      // Boxes side by side keep a gap wide enough for an arrow and its label.
      for (const a of boxes) {
        for (const b of boxes) {
          if (a === b || Math.abs(a.y - b.y) >= a.height) continue;
          expect(Math.abs(a.x - b.x) - (a.width + b.width) / 2, `${a.id} / ${b.id}`).toBeGreaterThanOrEqual(40);
        }
      }
      // The right-hand column ends near the right edge: the drawing uses the whole frame.
      const rightmost = Math.max(...boxes.map((n) => n.x + n.width / 2));
      expect(drawn - rightmost).toBeLessThan(40);
    });
  }

  it("puts the people who hold the request in their own lane", () => {
    const laneOf = (id: string) => {
      const node = layout.nodes.find((n) => n.id === id)!;
      return DIAGRAM_LANES.find((l) => node.y >= l.y && node.y < l.y + l.height)!.actor;
    };
    expect(laneOf("PENDING_APPROVAL")).toBe("MANAGER");
    expect(laneOf("NEED_INFO")).toBe("REQUESTER");
    expect(laneOf("file")).toBe("REQUESTER");
    expect(laneOf("SUBMITTED")).toBe("IT");
    expect(laneOf("IN_PROGRESS")).toBe("IT");
    expect(laneOf("ON_HOLD")).toBe("IT");
    const last = DIAGRAM_LANES[DIAGRAM_LANES.length - 1];
    expect(last.y + last.height).toBe(DIAGRAM_HEIGHT);
  });
});
