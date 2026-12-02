import { real, sqliteTable, text, } from "drizzle-orm/sqlite-core"

export const tbAccounts = sqliteTable("tb_accounts", {
    id: text("id").primaryKey(),
    type: text("type", { enum: ["WALLET", "BANK"] }).notNull(),
    surname: text("surname").notNull(),
    balance: real("balance").notNull().default(0)
})