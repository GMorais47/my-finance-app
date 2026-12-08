import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const AccountType = {
    WALLET: "WALLET",
    BANK: "BANK"
} as const;

export type AccountType = (typeof AccountType)[keyof typeof AccountType]

export const tbAccounts = sqliteTable("tb_accounts", {
    id: text("id").primaryKey(),
    type: text("type").$type<AccountType>().notNull(),
    surname: text("surname").notNull(),
    balance: real("balance").notNull().default(0)
})

export const tbTransaction = sqliteTable("tb_transaction", {
    id: text("id").primaryKey(),
    accountId: text("account_id")
        .references(() => tbAccounts.id, {
            onDelete: "cascade"
        })
        .notNull(),
    amount: real("amount").default(0).notNull(),
    date: integer("date", { mode: "timestamp" }).notNull(),
    confirmed: integer("confirmed", { mode: "boolean" }).default(false).notNull()
})