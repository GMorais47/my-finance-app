CREATE TABLE `tb_accounts` (
	`id` text PRIMARY KEY,
	`type` text NOT NULL,
	`surname` text NOT NULL,
	`balance` real DEFAULT 0 NOT NULL
);
