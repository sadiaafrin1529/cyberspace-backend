-- CreateTable
CREATE TABLE "OfficeLocation" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "titleEN" TEXT NOT NULL,
    "titleAZ" TEXT NOT NULL DEFAULT '',
    "titleRU" TEXT NOT NULL DEFAULT '',
    "addressEN" TEXT NOT NULL,
    "addressAZ" TEXT NOT NULL DEFAULT '',
    "addressRU" TEXT NOT NULL DEFAULT '',
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "OfficeLocation_pkey" PRIMARY KEY ("id")
);

-- Initial row: the values the public site showed before they became editable.
INSERT INTO "OfficeLocation"
    ("id", "titleEN", "titleAZ", "titleRU", "addressEN", "addressAZ", "addressRU", "latitude", "longitude")
VALUES
    (1, 'Our Office', 'Ofisimiz', 'Наш офис',
     '14 Hasan Mejidov Street, Baku, Azerbaijan',
     'Həsən Məcidov küç. 14, Bakı, Azərbaycan',
     'ул. Гасан Меджидов, 14, Баку, Азербайджан',
     40.38394, 49.81149);
