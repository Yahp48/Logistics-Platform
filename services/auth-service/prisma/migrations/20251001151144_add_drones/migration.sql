-- CreateTable
CREATE TABLE "drones" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "model" TEXT,
    "status" TEXT NOT NULL DEFAULT 'OFFLINE',
    "battery_level" INTEGER NOT NULL DEFAULT 100,
    "max_payload_kg" DOUBLE PRECISION NOT NULL DEFAULT 5.0,
    "max_range_km" DOUBLE PRECISION NOT NULL DEFAULT 20.0,
    "current_order_id" TEXT,
    "total_deliveries" INTEGER NOT NULL DEFAULT 0,
    "total_distance_km" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "drones_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "drones_current_order_id_key" ON "drones"("current_order_id");
