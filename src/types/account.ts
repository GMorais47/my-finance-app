import { AccountType } from "@/db/schema";
import * as Crypto from "expo-crypto";

export class Account {
    private id: string;
    private type: AccountType;
    private surname: string;
    private balance: number;

    constructor(type: AccountType, surname: string, balance: number, id?: string) {
        this.id = id || Crypto.randomUUID();
        this.type = type;

        const surnameTrim = surname.trim()
        if (!id && (surnameTrim.length < 3 || surnameTrim.length > 20)) throw new Error("O apelido deve conter entre 3 e 25 caracteres!")
        this.surname = surnameTrim;

        if (isNaN(balance)) throw new Error("O saldo deve ser um número!");
        this.balance = balance;
    }

    getId() { return this.id }

    getType() { return this.type }

    getSurname() { return this.surname }

    getBalance() { return this.balance }

    save() {
        return {
            id: this.id,
            type: this.type,
            surname: this.surname,
            balance: this.balance
        }
    }

    static fromDB(id: string, type: AccountType, surname: string, balance: number): Account {
        return new Account(type, surname, balance, id)
    }
}