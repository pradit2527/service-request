-- Service types added by administrators (on top of the built-in request types), each with its own icon, fields
-- and SLA tier. A request filed under one keeps type OTHER and points at it.

-- CreateTable
CREATE TABLE "tbl_service_types" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "category_key" TEXT NOT NULL,
    "name" JSONB NOT NULL,
    "description" JSONB NOT NULL,
    "sla_tier" "SlaTier" NOT NULL DEFAULT 'PROVISIONING',
    "fields" JSONB NOT NULL DEFAULT '[]',
    "icon_data" BYTEA,
    "icon_type" TEXT,
    "color" TEXT NOT NULL DEFAULT 'indigo',
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "created_by_id" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tbl_service_types_pkey" PRIMARY KEY ("id")
);

-- AlterTable
ALTER TABLE "tbl_service_requests" ADD COLUMN     "service_type_id" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "tbl_service_types_key_key" ON "tbl_service_types"("key");

-- CreateIndex
CREATE INDEX "tbl_service_types_is_active_category_key_sort_order_idx" ON "tbl_service_types"("is_active", "category_key", "sort_order");

-- CreateIndex
CREATE INDEX "tbl_service_requests_service_type_id_idx" ON "tbl_service_requests"("service_type_id");

-- AddForeignKey
ALTER TABLE "tbl_service_types" ADD CONSTRAINT "tbl_service_types_created_by_id_fkey" FOREIGN KEY ("created_by_id") REFERENCES "tbl_users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tbl_service_requests" ADD CONSTRAINT "tbl_service_requests_service_type_id_fkey" FOREIGN KEY ("service_type_id") REFERENCES "tbl_service_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
