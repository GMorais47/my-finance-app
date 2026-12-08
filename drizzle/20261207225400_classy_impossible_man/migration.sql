CREATE TABLE `tb_transaction` (
	`id` text PRIMARY KEY,
	`account_id` text NOT NULL,
	`amount` real DEFAULT 0 NOT NULL,
	`date` integer NOT NULL,
	`confirmed` integer DEFAULT false NOT NULL,
	CONSTRAINT `fk_tb_transaction_account_id_tb_accounts_id_fk` FOREIGN KEY (`account_id`) REFERENCES `tb_accounts`(`id`) ON DELETE CASCADE
);
