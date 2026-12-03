-- The account security policy: the values an administrator can change (ATECH Auth Standard, section 5).
-- One row, id 1. No row means the standard's own values: lock after 5 wrong passwords for 15 minutes, 30-day session.

-- CreateTable
CREATE TABLE "tbl_security_policy" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "lock_attempts" INTEGER NOT NULL DEFAULT 5,
    "lock_minutes" INTEGER NOT NULL DEFAULT 15,
    "session_days" INTEGER NOT NULL DEFAULT 30,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "updated_by_id" TEXT,

    CONSTRAINT "tbl_security_policy_pkey" PRIMARY KEY ("id")
);
