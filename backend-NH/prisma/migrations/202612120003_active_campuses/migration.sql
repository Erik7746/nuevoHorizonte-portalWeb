ALTER TABLE `Campus` ADD COLUMN `active` BOOLEAN NOT NULL DEFAULT true;

UPDATE `Campus` AS `campus`
JOIN `Campus` AS `central` ON `central`.`id` = 'central'
SET `campus`.`active` = false
WHERE `campus`.`id` <> `central`.`id`;
