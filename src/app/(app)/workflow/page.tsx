import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Ban,
  CircleCheckBig,
  CirclePause,
  CircleX,
  Flag,
  Inbox,
  MessageCircleMore,
  Pause,
  Plus,
  Send,
  ShieldCheck,
  Timer,
  UserRound,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Badge, StatusBadge, TONE_STYLE } from "@/components/badges";
import { PageHeader } from "@/components/page-header";
import { WorkflowDiagram } from "@/components/workflow-diagram";
import { requireUser } from "@/lib/dal";
import { getI18n } from "@/lib/i18n-server";
import { l, type Localized, type Translate } from "@/lib/i18n";
import { formatNumber } from "@/lib/labels";
import { getWorkflowCounts } from "@/lib/queries";
import { CURRENT_STATUSES, STATUS_TONE, isClosed, type RequestStatus, type Tone } from "@/lib/status";
import { btnPrimary, cardClass } from "@/lib/ui";
import {
  ACTOR_LABEL,
  SLA_CLOCK_LABEL,
  WORKFLOW_ACTORS,
  WORKFLOW_BRANCHES,
  WORKFLOW_STAGES,
  actorsAt,
  leadsTo,
  reachedFrom,
  slaClock,
  workflowTransitions,
  type SlaClock,
  type WorkflowActor,
} from "@/lib/workflow";

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Workflow" };
}

const STAGE_ICON: Record<string, LucideIcon> = {
  file: Send,
  approve: ShieldCheck,
  queue: Inbox,
  work: Wrench,
  done: CircleCheckBig,
};

const BRANCH_ICON: Partial<Record<RequestStatus, LucideIcon>> = {
  NEED_INFO: MessageCircleMore,
  ON_HOLD: CirclePause,
  REJECTED: CircleX,
  CANCELLED: Ban,
};

const ACTOR_ICON: Record<WorkflowActor, LucideIcon> = { REQUESTER: UserRound, MANAGER: ShieldCheck, IT: Users };
const ACTOR_TONE: Record<WorkflowActor, Tone> = { REQUESTER: "blue", MANAGER: "indigo", IT: "violet" };

const CLOCK_ICON: Record<SlaClock, LucideIcon> = { running: Timer, paused: Pause, stopped: Flag };
const CLOCK_TONE: Record<SlaClock, Tone> = { running: "green", paused: "amber", stopped: "slate" };

const ACTOR_DUTIES: Record<WorkflowActor, readonly Localized[]> = {
  REQUESTER: [
    l("ยื่นคำขอ กรอกวันที่ต้องการใช้งาน และเลือกหัวหน้าผู้อนุมัติ", "ຍື່ນຄຳຂໍ ຕື່ມວັນທີຕ້ອງການໃຊ້ງານ ແລະ ເລືອກຫົວໜ້າຜູ້ອະນຸມັດ", "Files the request, with the date it is needed and the approving manager"),
    l("ตอบข้อความเมื่อถูกขอข้อมูลเพิ่ม", "ຕອບຂໍ້ຄວາມເມື່ອຖືກຂໍຂໍ້ມູນເພີ່ມ", "Replies when asked for more information"),
    l("ยกเลิกคำขอได้จนกว่าทีม IT จะเริ่มทำ", "ຍົກເລີກຄຳຂໍໄດ້ຈົນກວ່າທີມ IT ຈະເລີ່ມເຮັດ", "Can cancel until IT starts the work"),
    l("ติดตามสถานะได้ที่เมนูคำขอของฉัน", "ຕິດຕາມສະຖານະໄດ້ທີ່ເມນູຄຳຂໍຂອງຂ້ອຍ", "Follows the status under My requests"),
  ],
  MANAGER: [
    l("อนุมัติหรือไม่อนุมัติที่เมนูรออนุมัติ", "ອະນຸມັດ ຫຼື ບໍ່ອະນຸມັດທີ່ເມນູລໍຖ້າອະນຸມັດ", "Approves or rejects under Approvals"),
    l("ถามข้อมูลเพิ่มจากผู้ขอก่อนตัดสินใจได้", "ຖາມຂໍ້ມູນເພີ່ມຈາກຜູ້ຂໍກ່ອນຕັດສິນໃຈໄດ້", "Can ask the requester for more information first"),
    l("ตั้งผู้อนุมัติแทนช่วงที่ไม่อยู่", "ຕັ້ງຜູ້ອະນຸມັດແທນຊ່ວງທີ່ບໍ່ຢູ່", "Names a stand-in while away"),
    l("อนุมัติคำขอของตัวเองไม่ได้", "ອະນຸມັດຄຳຂໍຂອງຕົນເອງບໍ່ໄດ້", "Never approves their own request"),
  ],
  IT: [
    l("รับงานและมอบหมายผู้รับผิดชอบ", "ຮັບວຽກ ແລະ ມອບໝາຍຜູ້ຮັບຜິດຊອບ", "Takes the request and assigns someone"),
    l("ขอข้อมูลเพิ่มหรือพักงานรอ Vendor / งบประมาณ", "ຂໍຂໍ້ມູນເພີ່ມ ຫຼື ພັກວຽກລໍ Vendor / ງົບປະມານ", "Asks for information or holds for a vendor / budget"),
    l("ปรับระดับ SLA ได้เมื่องานยากกว่าที่คาด", "ປັບລະດັບ SLA ໄດ້ເມື່ອວຽກຍາກກວ່າທີ່ຄາດ", "Can change the SLA tier when the work is bigger than expected"),
    l("ปิดงานเป็นเสร็จสิ้นเมื่อส่งมอบแล้ว", "ປິດວຽກເປັນສຳເລັດເມື່ອສົ່ງມອບແລ້ວ", "Marks it completed once delivered"),
  ],
};

function ActorChip({ actor, t }: { actor: WorkflowActor; t: Translate }) {
  const Icon = ACTOR_ICON[actor];
  return (
    <Badge tone={ACTOR_TONE[actor]}>
      <Icon className="-ml-0.5 h-3 w-3" aria-hidden />
      {t(ACTOR_LABEL[actor])}
    </Badge>
  );
}

function ClockChip({ clock, t }: { clock: SlaClock; t: Translate }) {
  const Icon = CLOCK_ICON[clock];
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium ${TONE_STYLE[CLOCK_TONE[clock]].text}`}>
      <Icon className="h-3.5 w-3.5" aria-hidden />
      {t(SLA_CLOCK_LABEL[clock])}
    </span>
  );
}

function SectionTitle({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-3">
      <h2 className="text-base font-semibold text-slate-900">{title}</h2>
      {description && <p className="mt-0.5 text-sm text-slate-500">{description}</p>}
    </div>
  );
}

// The request workflow from filing to completion: the main path, the side branches, who does what, the SLA clock
// and every status change the system allows. Open to everyone; the counts cover the requests the viewer can see.
export default async function WorkflowPage() {
  const { t, lang } = await getI18n();
  const user = await requireUser();
  const counts = await getWorkflowCounts(user);
  const transitions = workflowTransitions();

  const countLink = (status: RequestStatus) => {
    const count = counts[status];
    return (
      <Link
        href={`/requests?status=${status}`}
        className="group inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-500"
      >
        <span className="tabular-nums">{formatNumber(count, lang)}</span>
        {t("คำขอ", "ຄຳຂໍ", count === 1 ? "request" : "requests")}
        <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" aria-hidden />
      </Link>
    );
  };

  // Group the transitions by the status they leave, in workflow order.
  const fromStatuses = CURRENT_STATUSES.filter((status) => transitions.some((move) => move.from === status));
  const clockGroups: { clock: SlaClock; statuses: RequestStatus[] }[] = (["running", "paused", "stopped"] as const).map((clock) => ({
    clock,
    statuses: CURRENT_STATUSES.filter((status) => slaClock(status) === clock),
  }));

  return (
    <div className="space-y-8">
      <PageHeader
        title="Workflow"
        description={t(
          "ขั้นตอนของคำขอบริการตั้งแต่ยื่นคำขอ หัวหน้าอนุมัติ จนทีม IT ดำเนินการเสร็จสิ้น ใครทำอะไร และ SLA นับเวลาเมื่อไร",
          "ຂັ້ນຕອນຂອງຄຳຂໍບໍລິການຕັ້ງແຕ່ຍື່ນຄຳຂໍ ຫົວໜ້າອະນຸມັດ ຈົນທີມ IT ດຳເນີນການສຳເລັດ ໃຜເຮັດຫຍັງ ແລະ SLA ນັບເວລາເມື່ອໃດ",
          "How a service request moves from filing, through manager approval, to the IT team completing it: who does what, and when the SLA clock runs",
        )}
        actions={
          <Link href="/requests/new" className={btnPrimary}>
            <Plus className="h-4 w-4" aria-hidden />
            {t("สร้างคำขอใหม่", "ສ້າງຄຳຂໍໃໝ່", "New request")}
          </Link>
        }
      />

      {/* The diagram */}
      <section className={`${cardClass} overflow-hidden`} aria-labelledby="workflow-diagram">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-slate-100 px-5 pt-4 pb-3">
          <div>
            <h2 id="workflow-diagram" className="text-base font-semibold text-slate-900">
              {t("แผนภาพ Workflow", "ແຜນພາບ Workflow", "Workflow diagram")}
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              {t(
                "คลิกกล่องสถานะเพื่อดูคำขอที่อยู่ในขั้นนั้น ตัวเลขคือจำนวนคำขอตอนนี้",
                "ຄລິກກ່ອງສະຖານະເພື່ອເບິ່ງຄຳຂໍທີ່ຢູ່ໃນຂັ້ນນັ້ນ ຕົວເລກແມ່ນຈຳນວນຄຳຂໍຕອນນີ້",
                "Click a status to see the requests at that step; the number is how many are there now",
              )}
            </p>
          </div>
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
            {(
              [
                { color: "#6366f1", dash: undefined, label: l("เส้นทางหลัก", "ເສັ້ນທາງຫຼັກ", "Main path") },
                { color: "#f59e0b", dash: "5 4", label: l("ออกไปแล้ววนกลับ", "ອອກໄປແລ້ວວົນກັບ", "Away and back") },
                { color: "#ef4444", dash: "5 4", label: l("ปิดคำขอก่อนเสร็จ", "ປິດຄຳຂໍກ່ອນສຳເລັດ", "Closed early") },
              ] as const
            ).map((item) => (
              <li key={item.label.en} className="flex items-center gap-1.5">
                <svg width="26" height="8" viewBox="0 0 26 8" aria-hidden>
                  <line x1="1" y1="4" x2="21" y2="4" stroke={item.color} strokeWidth="2" strokeDasharray={item.dash} strokeLinecap="round" />
                  <path d="M20,0.5 L25.5,4 L20,7.5 Z" fill={item.color} />
                </svg>
                {t(item.label)}
              </li>
            ))}
          </ul>
        </div>
        {/* Edge to edge: the lanes run the full width of the card. */}
        <WorkflowDiagram counts={counts} />
        <p className="border-t border-slate-100 px-5 py-2.5 text-xs text-slate-500">
          {t(
            "แผนภาพแสดงเส้นทางที่ใช้บ่อย ทีม IT ไม่อนุมัติได้จากหลายสถานะ และผู้ขอยกเลิกได้ก่อน IT เริ่มทำ ดูการเปลี่ยนสถานะทุกแบบในตารางด้านล่าง",
            "ແຜນພາບສະແດງເສັ້ນທາງທີ່ໃຊ້ເລື້ອຍໆ ທີມ IT ບໍ່ອະນຸມັດໄດ້ຈາກຫຼາຍສະຖານະ ແລະ ຜູ້ຂໍຍົກເລີກໄດ້ກ່ອນ IT ເລີ່ມເຮັດ ເບິ່ງການປ່ຽນສະຖານະທຸກແບບໃນຕາຕະລາງດ້ານລຸ່ມ",
            "The diagram shows the usual paths. IT can also reject from several statuses, and the requester can cancel until IT starts; every status change is in the table below.",
          )}
        </p>
      </section>

      {/* Main path */}
      <section aria-labelledby="workflow-main">
        <h2 id="workflow-main" className="sr-only">
          {t("เส้นทางหลัก", "ເສັ້ນທາງຫຼັກ", "Main path")}
        </h2>
        <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
          <span className="font-medium text-slate-700">{t("ผู้ดำเนินการ", "ຜູ້ດຳເນີນການ", "Who acts")}:</span>
          {WORKFLOW_ACTORS.map((actor) => (
            <ActorChip key={actor} actor={actor} t={t} />
          ))}
          <span className="hidden h-4 w-px bg-slate-200 sm:block" aria-hidden />
          {clockGroups.map(({ clock }) => (
            <ClockChip key={clock} clock={clock} t={t} />
          ))}
        </div>

        <ol className="grid gap-3 lg:grid-cols-5 lg:gap-6">
          {WORKFLOW_STAGES.map((stage, index) => {
            const Icon = STAGE_ICON[stage.key] ?? Send;
            const tone: Tone = stage.status ? STATUS_TONE[stage.status] : "blue";
            const last = index === WORKFLOW_STAGES.length - 1;
            return (
              <li key={stage.key} className="relative flex flex-col">
                <article className={`${cardClass} flex h-full flex-col p-4`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-indigo-500 to-violet-500 text-xs font-semibold text-white shadow-sm shadow-indigo-500/30">
                      {index + 1}
                    </span>
                    <ActorChip actor={stage.actor} t={t} />
                  </div>
                  <div className="mt-3 flex items-center gap-2.5">
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${TONE_STYLE[tone].soft} ${TONE_STYLE[tone].text}`}>
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="text-sm leading-tight font-semibold text-slate-900">{t(stage.title)}</h3>
                  </div>
                  {stage.status && (
                    <div className="mt-2">
                      <StatusBadge status={stage.status} />
                    </div>
                  )}
                  <p className="mt-2 text-sm text-slate-600">{t(stage.summary)}</p>
                  <ul className="mt-2 space-y-1">
                    {stage.steps.map((step) => (
                      <li key={step.en} className="flex gap-2 text-xs text-slate-500">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-300" aria-hidden />
                        {t(step)}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    {stage.status ? (
                      <>
                        <ClockChip clock={slaClock(stage.status)} t={t} />
                        {countLink(stage.status)}
                      </>
                    ) : (
                      <Link href="/requests/new" className="group inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-500">
                        {t("สร้างคำขอใหม่", "ສ້າງຄຳຂໍໃໝ່", "New request")}
                        <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" aria-hidden />
                      </Link>
                    )}
                  </div>
                </article>
                {!last && (
                  <>
                    <span
                      className="absolute top-1/2 -right-[21px] z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-white text-indigo-500 shadow-sm ring-1 ring-slate-200 lg:flex"
                      aria-hidden
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                    <span className="flex justify-center pt-3 text-indigo-400 lg:hidden" aria-hidden>
                      <ArrowDown className="h-4 w-4" />
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      {/* Side branches */}
      <section>
        <SectionTitle
          title={t("ทางแยกจากเส้นทางหลัก", "ທາງແຍກຈາກເສັ້ນທາງຫຼັກ", "Ways off the main path")}
          description={t(
            "สองทางแรกกลับมาทำต่อได้ ส่วนไม่อนุมัติและยกเลิกเป็นการปิดคำขอ",
            "ສອງທາງທຳອິດກັບມາເຮັດຕໍ່ໄດ້ ສ່ວນບໍ່ອະນຸມັດ ແລະ ຍົກເລີກແມ່ນການປິດຄຳຂໍ",
            "The first two come back to the work; a rejection or a cancellation closes the request",
          )}
        />
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {WORKFLOW_BRANCHES.map((branch) => {
            const Icon = BRANCH_ICON[branch.status] ?? Flag;
            const tone = STATUS_TONE[branch.status];
            const next = leadsTo(branch.status);
            const by = [...new Set(transitions.filter((move) => move.to === branch.status).map((move) => move.actor))];
            return (
              <li key={branch.status} className={`${cardClass} flex flex-col p-4`}>
                <div className="flex items-center gap-2.5">
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${TONE_STYLE[tone].soft} ${TONE_STYLE[tone].text}`}>
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <StatusBadge status={branch.status} />
                </div>
                <p className="mt-3 text-sm text-slate-600">{t(branch.summary)}</p>
                <dl className="mt-3 space-y-2 text-xs">
                  <div>
                    <dt className="font-medium text-slate-500">{t("ใครเปลี่ยนมาสถานะนี้", "ໃຜປ່ຽນມາສະຖານະນີ້", "Who moves it here")}</dt>
                    <dd className="mt-1 flex flex-wrap gap-1">
                      {by.map((actor) => (
                        <ActorChip key={actor} actor={actor} t={t} />
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-slate-500">{t("มาจาก", "ມາຈາກ", "Comes from")}</dt>
                    <dd className="mt-1 flex flex-wrap gap-1">
                      {reachedFrom(branch.status).map((status) => (
                        <StatusBadge key={status} status={status} />
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-slate-500">{t("ไปต่อ", "ໄປຕໍ່", "Goes on to")}</dt>
                    <dd className="mt-1 flex flex-wrap gap-1">
                      {next.length > 0 ? (
                        next.map((status) => <StatusBadge key={status} status={status} />)
                      ) : (
                        <span className="inline-flex items-center gap-1 font-medium text-slate-500">
                          <Flag className="h-3.5 w-3.5" aria-hidden />
                          {t("จบคำขอ", "ຈົບຄຳຂໍ", "The request ends")}
                        </span>
                      )}
                    </dd>
                  </div>
                </dl>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <ClockChip clock={slaClock(branch.status)} t={t} />
                  {countLink(branch.status)}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="grid gap-6 xl:grid-cols-3">
        {/* Who does what */}
        <section className="xl:col-span-2">
          <SectionTitle title={t("ใครทำอะไร", "ໃຜເຮັດຫຍັງ", "Who does what")} />
          <ul className="grid gap-3 md:grid-cols-3">
            {WORKFLOW_ACTORS.map((actor) => {
              const Icon = ACTOR_ICON[actor];
              const tone = ACTOR_TONE[actor];
              return (
                <li key={actor} className={`${cardClass} p-4`}>
                  <div className="flex items-center gap-2.5">
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${TONE_STYLE[tone].soft} ${TONE_STYLE[tone].text}`}>
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="text-sm font-semibold text-slate-900">{t(ACTOR_LABEL[actor])}</h3>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {ACTOR_DUTIES[actor].map((duty) => (
                      <li key={duty.en} className="flex gap-2 text-sm text-slate-600">
                        <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${TONE_STYLE[tone].dot}`} aria-hidden />
                        {t(duty)}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </section>

        {/* SLA clock */}
        <section>
          <SectionTitle title={t("นาฬิกา SLA", "ໂມງ SLA", "The SLA clock")} />
          <div className={`${cardClass} space-y-3 p-4`}>
            {clockGroups.map(({ clock, statuses }) => (
              <div key={clock}>
                <ClockChip clock={clock} t={t} />
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {statuses.map((status) => (
                    <StatusBadge key={status} status={status} />
                  ))}
                </div>
              </div>
            ))}
            <p className="border-t border-slate-100 pt-3 text-xs text-slate-500">
              {t(
                "นับเฉพาะเวลาทำการ จันทร์–ศุกร์ 08:30–17:30 พักเที่ยง 12:00–13:00 เวลาที่หยุดนับจะเลื่อนวันครบกำหนดออกไปเท่ากัน",
                "ນັບສະເພາະເວລາເຮັດການ ຈັນ–ສຸກ 08:30–17:30 ພັກທ່ຽງ 12:00–13:00 ເວລາທີ່ຢຸດນັບຈະເລື່ອນວັນຄົບກຳນົດອອກໄປເທົ່າກັນ",
                "Only business hours count: Mon–Fri 08:30–17:30 with a 12:00–13:00 break. Paused time moves the due date back by the same amount.",
              )}
            </p>
          </div>
        </section>
      </div>

      {/* Every status change */}
      <section>
        <SectionTitle
          title={t("การเปลี่ยนสถานะทั้งหมด", "ການປ່ຽນສະຖານະທັງໝົດ", "Every status change")}
          description={t(
            "สร้างจากกฎในระบบโดยตรง จึงตรงกับสิ่งที่ทำได้จริงเสมอ",
            "ສ້າງຈາກກົດໃນລະບົບໂດຍກົງ ຈຶ່ງກົງກັບສິ່ງທີ່ເຮັດໄດ້ແທ້ສະເໝີ",
            "Built straight from the system's rules, so it always matches what can really be done",
          )}
        />
        <div className={`${cardClass} overflow-x-auto`}>
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="border-b border-slate-100 bg-slate-50/60 text-xs text-slate-500">
              <tr>
                <th scope="col" className="px-4 py-2.5 font-medium">{t("จากสถานะ", "ຈາກສະຖານະ", "From")}</th>
                <th scope="col" className="px-4 py-2.5 font-medium">{t("ไปเป็น", "ໄປເປັນ", "To")}</th>
                <th scope="col" className="px-4 py-2.5 font-medium">{t("ใครทำ", "ໃຜເຮັດ", "Who")}</th>
                <th scope="col" className="px-4 py-2.5 font-medium">{t("วิธี", "ວິທີ", "How")}</th>
              </tr>
            </thead>
            {fromStatuses.map((from) => {
              const moves = transitions.filter((move) => move.from === from);
              return (
                <tbody key={from} className="border-b border-slate-100 last:border-0">
                  {moves.map((move, index) => (
                    <tr key={`${move.to}-${move.actor}`}>
                      {index === 0 && (
                        <th scope="rowgroup" rowSpan={moves.length} className="px-4 py-2.5 align-top font-normal">
                          <StatusBadge status={from} />
                          <p className="mt-1.5 text-xs text-slate-400">
                            {actorsAt(from).map((actor) => t(ACTOR_LABEL[actor])).join(" · ")}
                          </p>
                        </th>
                      )}
                      <td className="px-4 py-2">
                        <span className="inline-flex items-center gap-1.5">
                          <ArrowRight className="h-3.5 w-3.5 text-slate-300" aria-hidden />
                          <StatusBadge status={move.to} />
                          {isClosed(move.to) && <Flag className="h-3.5 w-3.5 text-slate-400" aria-label={t("ปิดคำขอ", "ປິດຄຳຂໍ", "Closes the request")} />}
                        </span>
                      </td>
                      <td className="px-4 py-2">
                        <ActorChip actor={move.actor} t={t} />
                      </td>
                      <td className="px-4 py-2 text-slate-600">{t(move.how)}</td>
                    </tr>
                  ))}
                </tbody>
              );
            })}
          </table>
        </div>
      </section>
    </div>
  );
}
