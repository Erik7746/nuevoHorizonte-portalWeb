CREATE TABLE `CashPaymentDecision` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `paymentId` INTEGER NOT NULL,
    `staffId` CHAR(36) NOT NULL,
    `decision` ENUM('APROBADO', 'RECHAZADO') NOT NULL,
    `reason` VARCHAR(300) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `CashPaymentDecision_paymentId_id_idx`(`paymentId`, `id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

ALTER TABLE `CashPaymentDecision` ADD CONSTRAINT `CashPaymentDecision_paymentId_fkey` FOREIGN KEY (`paymentId`) REFERENCES `Payment`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE `CashPaymentDecision` ADD CONSTRAINT `CashPaymentDecision_staffId_fkey` FOREIGN KEY (`staffId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
