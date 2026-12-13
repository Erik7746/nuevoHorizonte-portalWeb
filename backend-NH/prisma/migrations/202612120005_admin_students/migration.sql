ALTER TABLE `User` ADD COLUMN `admissionCampusId` VARCHAR(191) NULL;

CREATE INDEX `User_admissionCampusId_idx` ON `User`(`admissionCampusId`);

ALTER TABLE `User` ADD CONSTRAINT `User_admissionCampusId_fkey` FOREIGN KEY (`admissionCampusId`) REFERENCES `Campus`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

CREATE TABLE `StudentProfileRevision` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `studentId` CHAR(36) NOT NULL,
    `actorId` CHAR(36) NULL,
    `reason` VARCHAR(300) NOT NULL,
    `before` JSON NOT NULL,
    `after` JSON NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `StudentProfileRevision_studentId_createdAt_idx`(`studentId`, `createdAt`),
    INDEX `StudentProfileRevision_actorId_idx`(`actorId`),
    PRIMARY KEY (`id`),
    CONSTRAINT `StudentProfileRevision_studentId_fkey` FOREIGN KEY (`studentId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `StudentProfileRevision_actorId_fkey` FOREIGN KEY (`actorId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
