/*
  Warnings:

  - You are about to drop the column `batteryLevel` on the `drones` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `drones` table. All the data in the column will be lost.
  - You are about to drop the column `currentOrderId` on the `drones` table. All the data in the column will be lost.
  - You are about to drop the column `maxPayloadKg` on the `drones` table. All the data in the column will be lost.
  - You are about to drop the column `maxRangeKm` on the `drones` table. All the data in the column will be lost.
  - You are about to drop the column `totalDeliveries` on the `drones` table. All the data in the column will be lost.
  - You are about to drop the column `totalDistanceKm` on the `drones` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `drones` table. All the data in the column will be lost.
  - Added the required column `updated_at` to the `drones` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "drones" DROP COLUMN "batteryLevel",
DROP COLUMN "createdAt",
DROP COLUMN "currentOrderId",
DROP COLUMN "maxPayloadKg",
DROP COLUMN "maxRangeKm",
DROP COLUMN "totalDeliveries",
DROP COLUMN "totalDistanceKm",
DROP COLUMN "updatedAt",
ADD COLUMN     "battery_level" INTEGER NOT NULL DEFAULT 100,
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "current_order_id" TEXT,
ADD COLUMN     "max_payload_kg" DOUBLE PRECISION NOT NULL DEFAULT 5.0,
ADD COLUMN     "max_range_km" DOUBLE PRECISION NOT NULL DEFAULT 20.0,
ADD COLUMN     "total_deliveries" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "total_distance_km" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL;
