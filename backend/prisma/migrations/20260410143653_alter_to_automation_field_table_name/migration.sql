/*
  Warnings:

  - You are about to drop the `fields` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "fields" DROP CONSTRAINT "fields_automation_id_fkey";

-- DropTable
DROP TABLE "fields";

-- CreateTable
CREATE TABLE "automation_fields" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "automation_id" TEXT NOT NULL,
    "is_nullable" BOOLEAN NOT NULL DEFAULT false,
    "is_array" BOOLEAN NOT NULL DEFAULT false,
    "field_type" "FieldTypes" NOT NULL,
    "regex_pattern" TEXT,
    "min_value" INTEGER,
    "max_value" INTEGER,
    "default_value" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "automation_fields_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "automation_fields" ADD CONSTRAINT "automation_fields_automation_id_fkey" FOREIGN KEY ("automation_id") REFERENCES "automations"("id") ON DELETE CASCADE ON UPDATE CASCADE;
