import * as Crypto from "expo-crypto";

export class User {
    private id: string;

    constructor(id?: string) {
        this.id = id || Crypto.randomUUID()
    }

    static fromDB(id: string) {
        return new User(id)
    }
}