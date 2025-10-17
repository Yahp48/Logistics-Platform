/*
  Warnings:

  - You are about to drop the `order_tracking` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `orders` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "order_tracking" DROP CONSTRAINT "order_tracking_orderId_fkey";

-- DropTable
DROP TABLE "order_tracking";

-- DropTable
DROP TABLE "orders";

-- CreateTable
CREATE TABLE "drones" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "model" TEXT,
    "status" TEXT NOT NULL DEFAULT 'OFFLINE',
    "batteryLevel" INTEGER NOT NULL DEFAULT 100,
    "currentOrderId" TEXT,
    "maxPayloadKg" DOUBLE PRECISION NOT NULL DEFAULT 5.0,
    "maxRangeKm" DOUBLE PRECISION NOT NULL DEFAULT 20.0,
    "totalDeliveries" INTEGER NOT NULL DEFAULT 0,
    "totalDistanceKm" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "drones_pkey" PRIMARY KEY ("id")
);
