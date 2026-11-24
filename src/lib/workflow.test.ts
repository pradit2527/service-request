import { describe, expect, it } from "vitest";
import { CANCELLABLE_STATUSES, CURRENT_STATUSES, LEGACY_STATUSES, isClosed, staffNextStatuses } from "./status";
import {
  WORKFLOW_BRANCHES,
  WORKFLOW_STAGES,
  actorsAt,
  leadsTo,
  reachedFrom,
  slaClock,
  workflowTransitions,
} from "./workflow";

describe("workflow page model", () => {
  it("shows every current status exactly once, on the main path or as a branch", () => {
    const shown = [...WORKFLOW_STAGES.map((stage) => stage.status), ...WORKFLOW_BRANCHES.map((branch) => branch.status)].filter(
      (status) => status !== null,
    );
    expect([...shown].sort()).toEqual([...CURRENT_STATUSES].sort());
    expect(new Set(shown).size).toBe(shown.length);
  });

  it("never shows the statuses of the old workflow", () => {
    const moves = workflowTransitions();
    for (const legacy of LEGACY_STATUSES) {
      expect(moves.some((move) => move.from === legacy || move.to === legacy)).toBe(false);
    }
  });

  it("can walk the main path from one stage to the next", () => {
    const path = WORKFLOW_STAGES.flatMap((stage) => (stage.status ? [stage.status] : []));
    expect(path).toEqual(["PENDING_APPROVAL", "SUBMITTED", "IN_PROGRESS", "COMPLETED"]);
    for (let i = 0; i < path.length - 1; i++) {
      expect(leadsTo(path[i]), `${path[i]} → ${path[i + 1]}`).toContain(path[i + 1]);
    }
  });

  it("lists every status change IT may make, from status.ts", () => {
    const byIt = workflowTransitions().filter((move) => move.actor === "IT");
    for (const from of CURRENT_STATUSES) {
      expect(byIt.filter((move) => move.from === from).map((move) => move.to).sort()).toEqual([...staffNextStatuses(from)].sort());
    }
  });

  it("leaves the approval decision to the manager and the cancellation to the requester", () => {
    expect(actorsAt("PENDING_APPROVAL")).toEqual(expect.arrayContaining(["MANAGER", "REQUESTER"]));
    expect(actorsAt("PENDING_APPROVAL")).not.toContain("IT");
    expect(reachedFrom("CANCELLED").sort()).toEqual([...CANCELLABLE_STATUSES].sort());
    expect(workflowTransitions().filter((move) => move.to === "CANCELLED").every((move) => move.actor === "REQUESTER")).toBe(true);
  });

  it("brings a request back to work when the requester answers a request for information", () => {
    expect(workflowTransitions()).toContainEqual(expect.objectContaining({ from: "NEED_INFO", to: "IN_PROGRESS", actor: "REQUESTER" }));
  });

  it("ends the request at every closing status and lets every branch be reached", () => {
    for (const status of CURRENT_STATUSES.filter(isClosed)) expect(leadsTo(status)).toEqual([]);
    for (const branch of WORKFLOW_BRANCHES) expect(reachedFrom(branch.status).length).toBeGreaterThan(0);
  });

  it("pauses the SLA clock while waiting on someone outside IT, and stops it once the request is closed", () => {
    expect(slaClock("PENDING_APPROVAL")).toBe("paused");
    expect(slaClock("NEED_INFO")).toBe("paused");
    expect(slaClock("ON_HOLD")).toBe("paused");
    expect(slaClock("SUBMITTED")).toBe("running");
    expect(slaClock("IN_PROGRESS")).toBe("running");
    expect(slaClock("COMPLETED")).toBe("stopped");
    expect(slaClock("CANCELLED")).toBe("stopped");
  });
});
