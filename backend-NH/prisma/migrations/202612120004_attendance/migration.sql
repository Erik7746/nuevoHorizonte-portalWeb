-- AlterTable
ALTER TABLE `StudyGroup` ADD COLUMN `scheduleChangedAt` DATETIME(3) NULL;

-- CreateTable
CREATE TABLE `AttendanceSession` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `groupId` INTEGER NOT NULL,
    `teacherId` CHAR(36) NOT NULL,
    `classDate` DATE NOT NULL,
    `fromMin` INTEGER NOT NULL,
    `untilMin` INTEGER NOT NULL,
    `courseName` VARCHAR(191) NOT NULL,
    `roomName` VARCHAR(191) NOT NULL,
    `version` INTEGER NOT NULL DEFAULT 1,
    `savedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `AttendanceSession_teacherId_classDate_idx`(`teacherId`, `classDate`),
    UNIQUE INDEX `AttendanceSession_groupId_classDate_fromMin_key`(`groupId`, `classDate`, `fromMin`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `AttendanceMark` (
    `sessionId` INTEGER NOT NULL,
    `enrollmentId` CHAR(36) NOT NULL,
    `status` ENUM('PRESENTE', 'TARDANZA', 'AUSENTE', 'JUSTIFICADA') NOT NULL,
    `note` VARCHAR(300) NULL,

    INDEX `AttendanceMark_enrollmentId_idx`(`enrollmentId`),
    PRIMARY KEY (`sessionId`, `enrollmentId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `AttendanceSession` ADD CONSTRAINT `AttendanceSession_groupId_fkey` FOREIGN KEY (`groupId`) REFERENCES `StudyGroup`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AttendanceSession` ADD CONSTRAINT `AttendanceSession_teacherId_fkey` FOREIGN KEY (`teacherId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AttendanceMark` ADD CONSTRAINT `AttendanceMark_sessionId_fkey` FOREIGN KEY (`sessionId`) REFERENCES `AttendanceSession`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AttendanceMark` ADD CONSTRAINT `AttendanceMark_enrollmentId_fkey` FOREIGN KEY (`enrollmentId`) REFERENCES `Enrollment`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

