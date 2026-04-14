-- CreateEnum
CREATE TYPE "ExecutionStatus" AS ENUM ('PENDING', 'RUNNING', 'SUCCESS', 'ERROR', 'CANCELED');

-- CreateTable
CREATE TABLE "automation_execution" (
    "id" TEXT NOT NULL,
    "automation_id" TEXT NOT NULL,
    "command" TEXT NOT NULL,
    "execution_status" "ExecutionStatus" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "automation_execution_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "automation_execution" ADD CONSTRAINT "automation_execution_automation_id_fkey" FOREIGN KEY ("automation_id") REFERENCES "automations"("id") ON DELETE CASCADE ON UPDATE CASCADE;
