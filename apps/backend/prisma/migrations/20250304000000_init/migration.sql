-- CreateEnum
CREATE TYPE "Role" AS ENUM ('admin', 'client');

-- CreateEnum
CREATE TYPE "JingleStatus" AS ENUM ('draft', 'aguardando_producao', 'em_producao', 'finalizado');

-- CreateEnum
CREATE TYPE "JingleEstilo" AS ENUM ('animado', 'emocional', 'moderno');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senha" TEXT NOT NULL,
    "plano" TEXT NOT NULL DEFAULT 'start',
    "role" "Role" NOT NULL DEFAULT 'client',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Jingle" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "nomeEmpresa" TEXT NOT NULL,
    "segmento" TEXT NOT NULL,
    "estilo" "JingleEstilo" NOT NULL,
    "publicoAlvo" TEXT NOT NULL,
    "diferenciais" TEXT NOT NULL,
    "letraGerada" TEXT,
    "status" "JingleStatus" NOT NULL DEFAULT 'draft',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Jingle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UsageCount" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "yearMonth" TEXT NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UsageCount_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "Jingle_userId_idx" ON "Jingle"("userId");

-- CreateIndex
CREATE INDEX "Jingle_userId_createdAt_idx" ON "Jingle"("userId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "UsageCount_userId_yearMonth_key" ON "UsageCount"("userId", "yearMonth");

-- CreateIndex
CREATE INDEX "UsageCount_userId_yearMonth_idx" ON "UsageCount"("userId", "yearMonth");

-- AddForeignKey
ALTER TABLE "Jingle" ADD CONSTRAINT "Jingle_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
