"use client";

import { useActionState } from "react";
import { signOutOtherDevices } from "@/app/actions/users";
import { useT } from "@/components/lang-provider";
import { submitWithoutReset } from "@/lib/submit-without-reset";
import { btnSecondary } from "@/lib/ui";

/** Under the list of signed-in devices on the profile page: signs the account out everywhere but here. */
export function SignOutOthersButton({ others }: { others: number }) {
  const t = useT();
  const [state, action, pending] = useActionState(signOutOtherDevices, undefined);

  return (
    <form onSubmit={submitWithoutReset(action)} className="flex flex-wrap items-center gap-3">
      <button type="submit" disabled={pending || others === 0} className={btnSecondary}>
        {pending ? t("กำลังออกจากระบบ...", "ກຳລັງອອກຈາກລະບົບ...", "Signing out...") : t("ออกจากระบบทุกอุปกรณ์อื่น", "ອອກທຸກອຸປະກອນອື່ນ", "Sign out every other device")}
      </button>
      {state?.ok && (
        <span role="status" className="rounded-lg bg-emerald-50 px-2.5 py-1 text-sm text-emerald-700">
          {state.info}
        </span>
      )}
    </form>
  );
}
