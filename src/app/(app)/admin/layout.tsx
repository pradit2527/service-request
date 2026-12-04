import { AdminTabs } from "@/components/admin-tabs";
import { PageHeader } from "@/components/page-header";
import { requireSystemManager } from "@/lib/dal";
import { getT } from "@/lib/i18n-server";
import { isAdmin } from "@/lib/permissions";

// The guard here keeps other people out of the pages; every server action checks the permission again itself.
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireSystemManager();
  const t = await getT();

  return (
    <div className="space-y-5">
      <PageHeader
        title={t("จัดการระบบ", "ຈັດການລະບົບ", "System management")}
        description={t(
          "เพิ่ม ดู แก้ไข และลบทุกอย่างในระบบ: ผู้ใช้ คำขอและข้อความ บทความฐานความรู้ ประเภทบริการ อุปกรณ์ที่เข้าสู่ระบบ และตัวนับเลขที่",
          "ເພີ່ມ, ເບິ່ງ, ແກ້ໄຂ ແລະ ລຶບທຸກຢ່າງໃນລະບົບ: ຜູ້ໃຊ້, ຄຳຂໍ ແລະ ຂໍ້ຄວາມ, ບົດຄວາມຖານຄວາມຮູ້, ປະເພດບໍລິການ, ອຸປະກອນທີ່ເຂົ້າສູ່ລະບົບ ແລະ ຕົວນັບເລກທີ່",
          "Add, view, edit and delete everything in the system: users, requests and their messages, knowledge base articles, service types, signed-in devices and running numbers",
        )}
      />
      <AdminTabs
        ariaLabel={t("หมวดการจัดการ", "ໝວດການຈັດການ", "Management sections")}
        items={[
          { href: "/admin/users", label: t("ผู้ใช้", "ຜູ້ໃຊ້", "Users") },
          { href: "/admin/requests", label: t("คำขอ", "ຄຳຂໍ", "Requests") },
          { href: "/admin/kb", label: t("ฐานความรู้", "ຖານຄວາມຮູ້", "Knowledge base") },
          { href: "/admin/audit", label: t("บันทึกการเปลี่ยนแปลง", "ບັນທຶກການປ່ຽນແປງ", "Change log") },
          // The account security policy and the system data are for administrators only; a manager does not see the tabs.
          ...(isAdmin(user)
            ? [
                { href: "/admin/service-types", label: t("ประเภทบริการ", "ປະເພດບໍລິການ", "Service types") },
                { href: "/admin/security", label: t("นโยบายความปลอดภัย", "ນະໂຍບາຍຄວາມປອດໄພ", "Security policy") },
                { href: "/admin/data", label: t("ข้อมูลระบบ", "ຂໍ້ມູນລະບົບ", "System data") },
              ]
            : []),
        ]}
      />
      {children}
    </div>
  );
}
