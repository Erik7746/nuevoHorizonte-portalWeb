-- CreateTable
CREATE TABLE `User` (
    `id` CHAR(36) NOT NULL,
    `role` ENUM('ADMINISTRADOR', 'PERSONAL_ADMINISTRATIVO', 'COORDINADOR_ACADEMICO', 'DOCENTE', 'ESTUDIANTE') NOT NULL DEFAULT 'ESTUDIANTE',
    `email` VARCHAR(191) NOT NULL,
    `dni` CHAR(8) NULL,
    `name` VARCHAR(191) NOT NULL,
    `surname` VARCHAR(191) NOT NULL,
    `passwordHash` VARCHAR(191) NOT NULL,
    `phone` VARCHAR(191) NULL,
    `birthday` DATE NULL,
    `school` VARCHAR(191) NULL,
    `guardianName` VARCHAR(191) NULL,
    `guardianEmail` VARCHAR(191) NULL,
    `guardianPhone` VARCHAR(191) NULL,
    `guardianRelation` VARCHAR(191) NULL,
    `guardianApprovedAt` DATETIME(3) NULL,
    `verifiedAt` DATETIME(3) NULL,
    `acceptedTerms` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `enabled` BOOLEAN NOT NULL DEFAULT true,

    UNIQUE INDEX `User_email_key`(`email`),
    UNIQUE INDEX `User_dni_key`(`dni`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Session` (
    `id` CHAR(36) NOT NULL,
    `userId` CHAR(36) NOT NULL,
    `expires` DATETIME(3) NOT NULL,
    `lastSeen` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `remember` BOOLEAN NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ActionToken` (
    `digest` CHAR(64) NOT NULL,
    `userId` CHAR(36) NOT NULL,
    `purpose` VARCHAR(191) NOT NULL,
    `expires` DATETIME(3) NOT NULL,
    `usedAt` DATETIME(3) NULL,

    INDEX `ActionToken_userId_purpose_idx`(`userId`, `purpose`),
    PRIMARY KEY (`digest`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Campus` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `address` VARCHAR(191) NOT NULL,
    `hours` VARCHAR(191) NOT NULL,
    `main` BOOLEAN NOT NULL DEFAULT false,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `StaffScope` (
    `userId` CHAR(36) NOT NULL,
    `campusId` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`userId`, `campusId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Cycle` (
    `slug` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `period` VARCHAR(191) NOT NULL,
    `summary` VARCHAR(191) NOT NULL,
    `weeks` INTEGER NOT NULL,
    `start` DATE NOT NULL,
    `end` DATE NOT NULL,
    `opens` DATETIME(3) NOT NULL,
    `closes` DATETIME(3) NOT NULL,
    `tuition` DECIMAL(10, 2) NOT NULL,
    `priceUnit` VARCHAR(191) NOT NULL,
    `fee` DECIMAL(10, 2) NOT NULL,
    `areas` JSON NOT NULL,
    `courses` JSON NOT NULL,
    `universities` JSON NOT NULL,
    `published` BOOLEAN NOT NULL DEFAULT false,
    `rank` INTEGER NOT NULL,

    PRIMARY KEY (`slug`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `StudyGroup` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `cycleId` VARCHAR(191) NOT NULL,
    `campusId` VARCHAR(191) NOT NULL,
    `teacherId` CHAR(36) NULL,
    `name` VARCHAR(191) NOT NULL,
    `shift` VARCHAR(191) NOT NULL,
    `room` VARCHAR(191) NOT NULL,
    `days` JSON NOT NULL,
    `fromMin` INTEGER NOT NULL,
    `untilMin` INTEGER NOT NULL,
    `capacity` INTEGER NOT NULL,
    `roomCapacity` INTEGER NOT NULL,

    UNIQUE INDEX `StudyGroup_cycleId_campusId_name_key`(`cycleId`, `campusId`, `name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Inquiry` (
    `id` CHAR(36) NOT NULL,
    `campusId` VARCHAR(191) NOT NULL,
    `cycle` VARCHAR(191) NULL,
    `name` VARCHAR(191) NOT NULL,
    `phone` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `message` TEXT NOT NULL,
    `consentAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `state` VARCHAR(191) NOT NULL DEFAULT 'NUEVA',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `Inquiry_campusId_createdAt_idx`(`campusId`, `createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Draft` (
    `userId` CHAR(36) NOT NULL,
    `period` VARCHAR(191) NOT NULL,
    `choice` JSON NOT NULL,

    PRIMARY KEY (`userId`, `period`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Enrollment` (
    `id` CHAR(36) NOT NULL,
    `userId` CHAR(36) NOT NULL,
    `period` VARCHAR(191) NOT NULL,
    `activePeriod` VARCHAR(191) NULL,
    `groupId` INTEGER NOT NULL,
    `area` VARCHAR(191) NOT NULL,
    `career` VARCHAR(191) NULL,
    `university` VARCHAR(191) NULL,
    `state` ENUM('RESERVADA', 'CONFIRMADA', 'VENCIDA', 'ANULADA') NOT NULL DEFAULT 'RESERVADA',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `expiresAt` DATETIME(3) NOT NULL,
    `termsVersion` VARCHAR(191) NOT NULL,
    `requestKey` VARCHAR(80) NOT NULL,
    `requestHash` CHAR(64) NOT NULL,

    INDEX `Enrollment_groupId_state_expiresAt_idx`(`groupId`, `state`, `expiresAt`),
    UNIQUE INDEX `Enrollment_userId_activePeriod_key`(`userId`, `activePeriod`),
    UNIQUE INDEX `Enrollment_userId_requestKey_key`(`userId`, `requestKey`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Payment` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `enrollmentId` CHAR(36) NOT NULL,
    `amount` DECIMAL(10, 2) NOT NULL,
    `currency` VARCHAR(191) NOT NULL DEFAULT 'PEN',
    `state` VARCHAR(191) NOT NULL DEFAULT 'PENDIENTE',

    UNIQUE INDEX `Payment_enrollmentId_key`(`enrollmentId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Session` ADD CONSTRAINT `Session_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ActionToken` ADD CONSTRAINT `ActionToken_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StaffScope` ADD CONSTRAINT `StaffScope_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StaffScope` ADD CONSTRAINT `StaffScope_campusId_fkey` FOREIGN KEY (`campusId`) REFERENCES `Campus`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StudyGroup` ADD CONSTRAINT `StudyGroup_cycleId_fkey` FOREIGN KEY (`cycleId`) REFERENCES `Cycle`(`slug`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StudyGroup` ADD CONSTRAINT `StudyGroup_campusId_fkey` FOREIGN KEY (`campusId`) REFERENCES `Campus`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StudyGroup` ADD CONSTRAINT `StudyGroup_teacherId_fkey` FOREIGN KEY (`teacherId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Inquiry` ADD CONSTRAINT `Inquiry_campusId_fkey` FOREIGN KEY (`campusId`) REFERENCES `Campus`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Draft` ADD CONSTRAINT `Draft_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Enrollment` ADD CONSTRAINT `Enrollment_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Enrollment` ADD CONSTRAINT `Enrollment_groupId_fkey` FOREIGN KEY (`groupId`) REFERENCES `StudyGroup`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Payment` ADD CONSTRAINT `Payment_enrollmentId_fkey` FOREIGN KEY (`enrollmentId`) REFERENCES `Enrollment`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

