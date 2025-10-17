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
