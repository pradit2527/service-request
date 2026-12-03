-- Handing a request to someone of the IT team becomes a right given to named people. The IT team no longer takes a
-- request by itself: a member works on a request only once it was assigned to them.

-- AlterTable
ALTER TABLE "tbl_users" ADD COLUMN     "can_assign_requests" BOOLEAN NOT NULL DEFAULT false;

-- The people who assign work today. On an installation that does not have them this changes nothing, and an
-- administrator or a manager ticks "Can assign work" on the user page instead.
UPDATE "tbl_users"
SET "can_assign_requests" = true
WHERE lower(btrim("name")) IN ('anon', 'อานน', 'pradit', 'pradit goft', 'pradit ratthanoo');
