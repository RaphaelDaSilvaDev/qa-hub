/*
  Warnings:

  - You are about to drop the column `command` on the `automation_execution` table. All the data in the column will be lost.
  - You are about to drop the column `path` on the `automations` table. All the data in the column will be lost.
  - Added the required column `full_command` to the `automation_execution` table without a default value. This is not possible if the table is not empty.
  - Added the required column `log_file_path` to the `automation_execution` table without a default value. This is not possible if the table is not empty.
  - Added the required column `base_command` to the `automations` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "automation_execution" DROP COLUMN "command",
ADD COLUMN     "full_command" TEXT NOT NULL,
ADD COLUMN     "log_file_path" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "automations" DROP COLUMN "path",
ADD COLUMN     "base_command" TEXT NOT NULL;
