import * as Crypto from "expo-crypto";

export class Transaction {
    private id: string;
    private accountId: string;
    private amount: number;
    private date: Date;
    private confirmed: boolean;

    constructor(accountId: string, amount: number, date: Date) {
        this.id = Crypto.randomUUID();
        this.accountId = accountId;
        if (isNaN(amount)) throw new Error("O valor deve ser um número!");
        this.amount = amount;
        this.date = date;
        this.confirmed = false;
    }

    save() {
        return {
            id: this.id,
            accountId: this.accountId,
            amount: this.amount,
            date: this.date,
            confirmed: this.confirmed,
        }
    }
}