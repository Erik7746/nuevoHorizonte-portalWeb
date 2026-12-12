-- AlterTable
ALTER TABLE `Cycle` ADD COLUMN `campusId` VARCHAR(191) NULL;

-- CreateTable
CREATE TABLE `Course` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `campusId` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `active` BOOLEAN NOT NULL DEFAULT true,

    UNIQUE INDEX `Course_campusId_name_key`(`campusId`, `name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `CycleCourse` (
    `cycleId` VARCHAR(191) NOT NULL,
    `courseId` INTEGER NOT NULL,

    PRIMARY KEY (`cycleId`, `courseId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Classroom` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `campusId` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `capacity` INTEGER NOT NULL,
    `active` BOOLEAN NOT NULL DEFAULT true,

    UNIQUE INDEX `Classroom_campusId_name_key`(`campusId`, `name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ScheduleBlock` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `groupId` INTEGER NOT NULL,
    `courseId` INTEGER NOT NULL,
    `roomId` INTEGER NOT NULL,
    `teacherId` CHAR(36) NULL,
    `days` JSON NOT NULL,
    `fromMin` INTEGER NOT NULL,
    `untilMin` INTEGER NOT NULL,

    INDEX `ScheduleBlock_groupId_idx`(`groupId`),
    INDEX `ScheduleBlock_roomId_idx`(`roomId`),
    INDEX `ScheduleBlock_teacherId_idx`(`teacherId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Cycle` ADD CONSTRAINT `Cycle_campusId_fkey` FOREIGN KEY (`campusId`) REFERENCES `Campus`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Course` ADD CONSTRAINT `Course_campusId_fkey` FOREIGN KEY (`campusId`) REFERENCES `Campus`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `CycleCourse` ADD CONSTRAINT `CycleCourse_cycleId_fkey` FOREIGN KEY (`cycleId`) REFERENCES `Cycle`(`slug`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `CycleCourse` ADD CONSTRAINT `CycleCourse_courseId_fkey` FOREIGN KEY (`courseId`) REFERENCES `Course`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Classroom` ADD CONSTRAINT `Classroom_campusId_fkey` FOREIGN KEY (`campusId`) REFERENCES `Campus`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ScheduleBlock` ADD CONSTRAINT `ScheduleBlock_groupId_fkey` FOREIGN KEY (`groupId`) REFERENCES `StudyGroup`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ScheduleBlock` ADD CONSTRAINT `ScheduleBlock_courseId_fkey` FOREIGN KEY (`courseId`) REFERENCES `Course`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ScheduleBlock` ADD CONSTRAINT `ScheduleBlock_roomId_fkey` FOREIGN KEY (`roomId`) REFERENCES `Classroom`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ScheduleBlock` ADD CONSTRAINT `ScheduleBlock_teacherId_fkey` FOREIGN KEY (`teacherId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- Atribuir la sede de los ciclos existentes cuando todos sus grupos tienen la misma.
UPDATE `Cycle` AS cycle
JOIN (
    SELECT `cycleId`, MIN(`campusId`) AS `campusId`
    FROM `StudyGroup`
    GROUP BY `cycleId`
    HAVING COUNT(DISTINCT `campusId`) = 1
) AS campus ON campus.`cycleId` = cycle.`slug`
SET cycle.`campusId` = campus.`campusId`;

-- Conservar la oferta anterior y preparar los catálogos editables de cada sede.
INSERT INTO `Classroom` (`campusId`, `name`, `capacity`)
SELECT `campusId`, `room`, GREATEST(1, MAX(`roomCapacity`))
FROM `StudyGroup`
GROUP BY `campusId`, `room`;

INSERT INTO `Course` (`campusId`, `name`)
SELECT DISTINCT study.`campusId`, subject.`name`
FROM (SELECT DISTINCT `cycleId`, `campusId` FROM `StudyGroup`) AS study
JOIN `Cycle` AS cycle ON study.`cycleId` = cycle.`slug`
CROSS JOIN JSON_TABLE(cycle.`courses`, '$[*]' COLUMNS (`name` VARCHAR(191) PATH '$')) AS subject
WHERE subject.`name` IS NOT NULL AND TRIM(subject.`name`) <> '';

INSERT INTO `CycleCourse` (`cycleId`, `courseId`)
SELECT DISTINCT study.`cycleId`, course.`id`
FROM (SELECT DISTINCT `cycleId`, `campusId` FROM `StudyGroup`) AS study
JOIN `Cycle` AS cycle ON study.`cycleId` = cycle.`slug`
CROSS JOIN JSON_TABLE(cycle.`courses`, '$[*]' COLUMNS (`name` VARCHAR(191) PATH '$')) AS subject
JOIN `Course` AS course ON course.`campusId` = study.`campusId`
    AND course.`name` = subject.`name` COLLATE utf8mb4_unicode_ci;
