// The systems a person can enter from the portal page shown after sign-in. Pure module.
// Adding a system is one entry here; the portal draws a card per entry.

import { l, type Localized } from "@/lib/i18n";

export type SystemKey = "srm" | "incident";

export type SystemEntry = {
  key: SystemKey;
  name: Localized;
  /** Short English tag under the name, the same in every language. */
  tag: string;
  /** The words written on the system's tile, in English like the company's own icons. */
  tileLabel: string;
  description: Localized;
  /** The system's home page. */
  href: string;
  /** False while the system is still being built: its card is shown but cannot be entered. */
  available: boolean;
};

export const SYSTEMS: readonly SystemEntry[] = [
  {
    key: "srm",
    name: l("ระบบคำขอบริการ", "ລະບົບຄຳຂໍບໍລິການ", "Service Request"),
    tag: "Service Request Management (SRM)",
    tileLabel: "Service Request",
    description: l(
      "ยื่นคำขอสิทธิ์ ข้อมูล การ Deploy อุปกรณ์ และโครงสร้างพื้นฐานที่วางแผนล่วงหน้าได้ พร้อมติดตามการอนุมัติและ SLA",
      "ຍື່ນຄຳຂໍສິດ, ຂໍ້ມູນ, ການ Deploy, ອຸປະກອນ ແລະ ໂຄງສ້າງພື້ນຖານທີ່ວາງແຜນລ່ວງໜ້າໄດ້ ພ້ອມຕິດຕາມການອະນຸມັດ ແລະ SLA",
      "Request access, data, deployments, equipment and infrastructure that can be planned ahead, and follow approvals and SLAs",
    ),
    href: "/",
    available: true,
  },
  {
    key: "incident",
    name: l("ระบบแจ้งเหตุขัดข้อง", "ລະບົບແຈ້ງເຫດຂັດຂ້ອງ", "Incident"),
    tag: "Incident Management",
    tileLabel: "Incident",
    description: l(
      "แจ้งอุปกรณ์หรือระบบเสีย ใช้งานไม่ได้ ให้ทีม IT แก้ไขตามระดับความรุนแรง P1–P4",
      "ແຈ້ງອຸປະກອນ ຫຼື ລະບົບເສຍ ໃຊ້ງານບໍ່ໄດ້ ໃຫ້ທີມ IT ແກ້ໄຂຕາມລະດັບຄວາມຮຸນແຮງ P1–P4",
      "Report broken equipment or a system that is down for the IT team to fix by severity P1–P4",
    ),
    href: "/incident",
    available: false,
  },
];
