-- ATECH Auth phase 3: a temporary password given by an administrator expires (24 hours by default, in the policy).
-- Temporary passwords given before this have no expiry time and keep working until they are replaced.

-- AlterTable
ALTER TABLE "tbl_users" ADD COLUMN     "temp_password_expires_at" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "tbl_security_policy" ADD COLUMN     "temp_password_hours" INTEGER NOT NULL DEFAULT 24;
