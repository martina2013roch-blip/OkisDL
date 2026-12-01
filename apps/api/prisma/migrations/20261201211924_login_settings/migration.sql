-- CreateTable
CREATE TABLE "login_settings" (
    "id" TEXT NOT NULL DEFAULT 'default',
    "primary_color" TEXT NOT NULL DEFAULT '#111827',
    "background_color" TEXT NOT NULL DEFAULT '#cfe3f2',
    "card_color" TEXT NOT NULL DEFAULT '#ffffff',
    "text_color" TEXT NOT NULL DEFAULT '#111111',
    "overlay_text" TEXT NOT NULL DEFAULT '',
    "image_data" BYTEA,
    "image_mime_type" TEXT,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "login_settings_pkey" PRIMARY KEY ("id")
);
