// The request workflow as the /workflow page shows it: the main path from filing to completion, the side
// branches, who acts at each point, and what the SLA clock does. Pure module.
//
// The transitions are built from the rules in status.ts (staffNextStatuses, CANCELLABLE_STATUSES), not written
// out a second time, so the page cannot drift from what the system really allows. workflow.test.ts checks that
// every current status appears on the page exactly once.

import { l, type Localized } from "./i18n";
import {
  CANCELLABLE_STATUSES,
  CURRENT_STATUSES,
  NOTE_REQUIRED_STATUSES,
  isClosed,
  isPaused,
  staffNextStatuses,
  type RequestStatus,
} from "./status";

export type WorkflowActor = "REQUESTER" | "MANAGER" | "IT";

export const WORKFLOW_ACTORS: readonly WorkflowActor[] = ["REQUESTER", "MANAGER", "IT"];

export const ACTOR_LABEL: Record<WorkflowActor, Localized> = {
  REQUESTER: l("ผู้ขอ", "ຜູ້ຂໍ", "Requester"),
  MANAGER: l("หัวหน้างาน", "ຫົວໜ້າ", "Manager"),
  IT: l("ทีม IT", "ທີມ IT", "IT team"),
};

/** What the SLA clock does while a request is in a status (see PAUSE_STATUSES in status.ts). */
export type SlaClock = "running" | "paused" | "stopped";

export function slaClock(status: RequestStatus): SlaClock {
  if (isClosed(status)) return "stopped";
  return isPaused(status) ? "paused" : "running";
}

export const SLA_CLOCK_LABEL: Record<SlaClock, Localized> = {
  running: l("SLA นับเวลา", "SLA ນັບເວລາ", "SLA clock running"),
  paused: l("SLA หยุดนับ", "SLA ຢຸດນັບ", "SLA clock paused"),
  stopped: l("SLA สิ้นสุด", "SLA ສິ້ນສຸດ", "SLA clock stopped"),
};

export type WorkflowStage = {
  key: string;
  /** The status a request has while it is at this stage; null for the act of filing it. */
  status: RequestStatus | null;
  actor: WorkflowActor;
  title: Localized;
  summary: Localized;
  /** What happens at this stage, in order. */
  steps: readonly Localized[];
};

/** The main path, left to right: file → manager approves → waiting for IT → IT works on it → completed. */
export const WORKFLOW_STAGES: readonly WorkflowStage[] = [
  {
    key: "file",
    status: null,
    actor: "REQUESTER",
    title: l("ยื่นคำขอ", "ຍື່ນຄຳຂໍ", "File the request"),
    summary: l(
      "พนักงานเลือกประเภทคำขอ กรอกรายละเอียด วันที่ต้องการใช้งาน และเลือกหัวหน้าผู้อนุมัติ",
      "ພະນັກງານເລືອກປະເພດຄຳຂໍ ຕື່ມລາຍລະອຽດ ວັນທີຕ້ອງການໃຊ້ງານ ແລະ ເລືອກຫົວໜ້າຜູ້ອະນຸມັດ",
      "The employee picks a request type, fills in the details and the date it is needed, and picks the approving manager",
    ),
    steps: [
      l("ระบบออกเลขคำขอและกำหนดระดับ SLA", "ລະບົບອອກເລກຄຳຂໍ ແລະ ກຳນົດລະດັບ SLA", "The system gives it a number and an SLA tier"),
      l("ส่งต่อให้หัวหน้าที่เลือกไว้", "ສົ່ງຕໍ່ໃຫ້ຫົວໜ້າທີ່ເລືອກໄວ້", "It goes to the chosen manager"),
    ],
  },
  {
    key: "approve",
    status: "PENDING_APPROVAL",
    actor: "MANAGER",
    title: l("หัวหน้าอนุมัติ", "ຫົວໜ້າອະນຸມັດ", "Manager approval"),
    summary: l(
      "หัวหน้างานตรวจคำขอแล้วตัดสินใจ ทุกคำขอต้องผ่านขั้นนี้ก่อนถึงทีม IT",
      "ຫົວໜ້າກວດຄຳຂໍແລ້ວຕັດສິນໃຈ ທຸກຄຳຂໍຕ້ອງຜ່ານຂັ້ນນີ້ກ່ອນເຖິງທີມ IT",
      "The manager reviews the request and decides; every request passes here before it reaches IT",
    ),
    steps: [
      l("อนุมัติ → ส่งเข้าคิวทีม IT", "ອະນຸມັດ → ສົ່ງເຂົ້າຄິວທີມ IT", "Approve → it joins the IT queue"),
      l("ไม่อนุมัติ → ปิดคำขอ (ต้องระบุเหตุผล)", "ບໍ່ອະນຸມັດ → ປິດຄຳຂໍ (ຕ້ອງລະບຸເຫດຜົນ)", "Reject → the request closes (a reason is required)"),
      l("ถามข้อมูลเพิ่มจากผู้ขอได้ก่อนตัดสินใจ", "ຖາມຂໍ້ມູນເພີ່ມຈາກຜູ້ຂໍໄດ້ກ່ອນຕັດສິນໃຈ", "Can ask the requester for more information first"),
    ],
  },
  {
    key: "queue",
    status: "SUBMITTED",
    actor: "IT",
    title: l("รอ IT รับงาน", "ລໍ IT ຮັບວຽກ", "In the IT queue"),
    summary: l(
      "คำขอที่อนุมัติแล้วเข้าคิวทีม IT รอหัวหน้าแผนกเลือกผู้รับผิดชอบ",
      "ຄຳຂໍທີ່ອະນຸມັດແລ້ວເຂົ້າຄິວທີມ IT ລໍຫົວໜ້າພະແນກເລືອກຜູ້ຮັບຜິດຊອບ",
      "Approved requests wait in the IT queue until a department head chooses who takes them",
    ),
    steps: [
      l(
        "หัวหน้าแผนกมอบหมายงานให้พนักงานไอที หรือรับงานเอง พนักงานไอทีรับเรื่องเองไม่ได้",
        "ຫົວໜ້າພະແນກມອບໝາຍວຽກໃຫ້ພະນັກງານໄອທີ ຫຼື ຮັບວຽກເອງ ພະນັກງານໄອທີຮັບເລື່ອງເອງບໍ່ໄດ້",
        "A department head assigns it to IT staff or takes it themselves; IT staff cannot take a request themselves",
      ),
      l("การตอบรับครั้งแรกหยุดนาฬิกา SLA ตอบรับ", "ການຕອບຮັບຄັ້ງທຳອິດຢຸດໂມງ SLA ຕອບຮັບ", "The first response stops the response clock"),
    ],
  },
  {
    key: "work",
    status: "IN_PROGRESS",
    actor: "IT",
    title: l("IT ดำเนินการ", "IT ດຳເນີນການ", "IT works on it"),
    summary: l(
      "ผู้รับผิดชอบลงมือทำ และแจ้งความคืบหน้าผ่านข้อความในคำขอ",
      "ຜູ້ຮັບຜິດຊອບລົງມືເຮັດ ແລະ ແຈ້ງຄວາມຄືບໜ້າຜ່ານຂໍ້ຄວາມໃນຄຳຂໍ",
      "The assignee does the work and posts progress as messages on the request",
    ),
    steps: [
      l("ขอข้อมูลเพิ่มหรือพักงานรอ Vendor ได้", "ຂໍຂໍ້ມູນເພີ່ມ ຫຼື ພັກວຽກລໍ Vendor ໄດ້", "Can ask for information or hold for a vendor"),
      l(
        "ทำเสร็จ → ผู้ที่ได้รับสิทธิ์ปิดงานเปลี่ยนเป็นเสร็จสิ้น",
        "ເຮັດສຳເລັດ → ຜູ້ທີ່ໄດ້ຮັບສິດປິດວຽກປ່ຽນເປັນສຳເລັດ",
        "Done → someone who may close requests marks it completed",
      ),
    ],
  },
  {
    key: "done",
    status: "COMPLETED",
    actor: "IT",
    title: l("เสร็จสิ้น", "ສຳເລັດ", "Completed"),
    summary: l(
      "ปิดคำขอและบันทึกเวลาส่งมอบเทียบกับ SLA ผู้ขอเห็นผลในรายการคำขอ",
      "ປິດຄຳຂໍ ແລະ ບັນທຶກເວລາສົ່ງມອບທຽບກັບ SLA ຜູ້ຂໍເຫັນຜົນໃນລາຍການຄຳຂໍ",
      "The request closes and its delivery time is measured against the SLA; the requester sees the result",
    ),
    steps: [l("นับเข้า SLA Pass Rate ของเดือน", "ນັບເຂົ້າ SLA Pass Rate ຂອງເດືອນ", "Counts towards the month's SLA pass rate")],
  },
];

export type WorkflowBranch = {
  status: RequestStatus;
  summary: Localized;
};

/** The ways off the main path: two that come back to it, two that end the request. */
export const WORKFLOW_BRANCHES: readonly WorkflowBranch[] = [
  {
    status: "NEED_INFO",
    summary: l(
      "ทีม IT ขอข้อมูลเพิ่ม เมื่อผู้ขอตอบข้อความ คำขอกลับไปดำเนินการต่อเอง",
      "ທີມ IT ຂໍຂໍ້ມູນເພີ່ມ ເມື່ອຜູ້ຂໍຕອບຂໍ້ຄວາມ ຄຳຂໍກັບໄປດຳເນີນການຕໍ່ເອງ",
      "IT asks for more information; when the requester replies, the request goes back to work by itself",
    ),
  },
  {
    status: "ON_HOLD",
    summary: l(
      "พักงานระหว่างรอ Vendor สั่งซื้อ หรืออนุมัติงบประมาณ",
      "ພັກວຽກລະຫວ່າງລໍ Vendor, ສັ່ງຊື້ ຫຼື ອະນຸມັດງົບປະມານ",
      "Work is held while waiting for a vendor, a purchase or a budget",
    ),
  },
  {
    status: "REJECTED",
    summary: l(
      "ไม่อนุมัติหรือทำให้ไม่ได้ คำขอปิดถาวร ถ้าต้องการต้องยื่นใหม่",
      "ບໍ່ອະນຸມັດ ຫຼື ເຮັດໃຫ້ບໍ່ໄດ້ ຄຳຂໍປິດຖາວອນ ຖ້າຕ້ອງການຕ້ອງຍື່ນໃໝ່",
      "Rejected or cannot be done; the request closes for good and a new one has to be filed",
    ),
  },
  {
    status: "CANCELLED",
    summary: l(
      "ผู้ขอยกเลิกเองได้จนกว่าทีม IT จะเริ่มลงมือทำ",
      "ຜູ້ຂໍຍົກເລີກເອງໄດ້ຈົນກວ່າທີມ IT ຈະເລີ່ມລົງມືເຮັດ",
      "The requester can cancel it until IT starts the work",
    ),
  },
];

export type WorkflowTransition = {
  from: RequestStatus;
  to: RequestStatus;
  actor: WorkflowActor;
  how: Localized;
};

const APPROVE = l("อนุมัติ", "ອະນຸມັດ", "Approve");
const REJECT = l("ไม่อนุมัติ (ต้องระบุเหตุผล)", "ບໍ່ອະນຸມັດ (ຕ້ອງລະບຸເຫດຜົນ)", "Reject (with a reason)");
const REPLY = l("ตอบข้อความ แล้วกลับไปดำเนินการเอง", "ຕອບຂໍ້ຄວາມ ແລ້ວກັບໄປດຳເນີນການເອງ", "Reply; it goes back to work by itself");
const CHANGE = l("เปลี่ยนสถานะ", "ປ່ຽນສະຖານະ", "Change the status");
const CHANGE_WITH_NOTE = l("เปลี่ยนสถานะ (ต้องเขียนเหตุผล)", "ປ່ຽນສະຖານະ (ຕ້ອງຂຽນເຫດຜົນ)", "Change the status (with a reason)");
const CANCEL = l("ยกเลิกคำขอ", "ຍົກເລີກຄຳຂໍ", "Cancel the request");

const ACTOR_ORDER: Record<WorkflowActor, number> = { REQUESTER: 0, MANAGER: 1, IT: 2 };

/**
 * Every move a request can make in the current workflow, ordered by the status it leaves and then by who makes it:
 * the manager's decision, IT's status changes (from status.ts), the requester's reply to a request for information,
 * and the requester's cancellation.
 */
export function workflowTransitions(): WorkflowTransition[] {
  const moves: WorkflowTransition[] = [
    { from: "PENDING_APPROVAL", to: "SUBMITTED", actor: "MANAGER", how: APPROVE },
    { from: "PENDING_APPROVAL", to: "REJECTED", actor: "MANAGER", how: REJECT },
    { from: "NEED_INFO", to: "IN_PROGRESS", actor: "REQUESTER", how: REPLY },
  ];
  for (const from of CURRENT_STATUSES) {
    for (const to of staffNextStatuses(from)) {
      moves.push({ from, to, actor: "IT", how: NOTE_REQUIRED_STATUSES.includes(to) ? CHANGE_WITH_NOTE : CHANGE });
    }
  }
  for (const from of CANCELLABLE_STATUSES) moves.push({ from, to: "CANCELLED", actor: "REQUESTER", how: CANCEL });

  const position = (status: RequestStatus) => CURRENT_STATUSES.indexOf(status);
  return moves.sort(
    (a, b) => position(a.from) - position(b.from) || ACTOR_ORDER[a.actor] - ACTOR_ORDER[b.actor] || position(a.to) - position(b.to),
  );
}

function unique<T>(values: T[]): T[] {
  return [...new Set(values)];
}

/** The statuses a request can reach `status` from, in workflow order. */
export function reachedFrom(status: RequestStatus): RequestStatus[] {
  return unique(workflowTransitions().filter((move) => move.to === status).map((move) => move.from));
}

/** The statuses a request can go to from `status`, in workflow order (empty for a status that ends the request). */
export function leadsTo(status: RequestStatus): RequestStatus[] {
  return unique(workflowTransitions().filter((move) => move.from === status).map((move) => move.to)).sort(
    (a, b) => CURRENT_STATUSES.indexOf(a) - CURRENT_STATUSES.indexOf(b),
  );
}

/** Who can move a request on from `status`. */
export function actorsAt(status: RequestStatus): WorkflowActor[] {
  return unique(workflowTransitions().filter((move) => move.from === status).map((move) => move.actor));
}
