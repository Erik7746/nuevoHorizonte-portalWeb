CREATE TABLE `CourseTeacher` (
    `courseId` INTEGER NOT NULL,
    `teacherId` CHAR(36) NOT NULL,

    INDEX `CourseTeacher_teacherId_idx`(`teacherId`),
    PRIMARY KEY (`courseId`, `teacherId`),
    CONSTRAINT `CourseTeacher_courseId_fkey` FOREIGN KEY (`courseId`) REFERENCES `Course`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `CourseTeacher_teacherId_fkey` FOREIGN KEY (`teacherId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO `CourseTeacher` (`courseId`, `teacherId`)
SELECT DISTINCT `courseId`, `teacherId`
FROM `ScheduleBlock`
WHERE `teacherId` IS NOT NULL;
