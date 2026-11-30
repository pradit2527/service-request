-- Closing a request (marking it completed) becomes a right given to named people instead of something every
-- member of the IT team can do.

-- AlterTable
ALTER TABLE "tbl_users" ADD COLUMN     "can_close_requests" BOOLEAN NOT NULL DEFAULT false;

-- The three people who close requests today. On an installation that does not have them this changes nothing, and
-- an administrator or a manager ticks "Can close requests" on the user page instead.
UPDATE "tbl_users"
SET "can_close_requests" = true
WHERE lower(btrim("name")) IN ('anon', 'อานน', 'park', 'pradit', 'pradit goft');
