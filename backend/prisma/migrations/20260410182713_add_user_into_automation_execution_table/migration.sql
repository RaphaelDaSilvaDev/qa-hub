/*
  Warnings:

  - Added the required column `user_id` to the `automation_execution` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "automation_execution" ADD COLUMN     "user_id" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "automation_execution" ADD CONSTRAINT "automation_execution_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
