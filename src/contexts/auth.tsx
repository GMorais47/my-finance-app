import { User } from "@/types/user";
import * as Crypto from "expo-crypto";
import * as SecureStore from "expo-secure-store";
import { createContext, ReactNode, useContext, useState } from "react";

const TOKEN_KEY = "TOKEN_KEY";

interface Context {
    user: User | null,
    verifySession: () => Promise<void>,
    signIn: (email: string, password: string) => Promise<void>,
    signOut: () => Promise<void>,
    register: (form: FormData) => Promise<void>
}

const Context = createContext<Context>(null!);

export default function AuthProvider({ children }: Readonly<{ children?: ReactNode }>) {
    const [user, setUser] = useState<User | null>(null);

    const verifySession = async () => {
        try {
            const token = await SecureStore.getItemAsync(TOKEN_KEY);

            console.warn("Token: ", token)
            if (!token) return;

            // setar token no contexto;

            setUser(User.fromDB("api-id")); // simula a recuperação do usuário autenticado
        } catch (error) {

        }
    }

    const signIn = async (email: string, password: string) => {
        try {
            await SecureStore.setItemAsync(TOKEN_KEY, Crypto.randomUUID())
            setUser(new User())
        } catch (error) {
            await SecureStore.deleteItemAsync(TOKEN_KEY)
            setUser(null)
        }
    }

    const signOut = async () => {
        try {
            await SecureStore.deleteItemAsync(TOKEN_KEY)
            setUser(null)
        } catch (error) {
            await SecureStore.deleteItemAsync(TOKEN_KEY)
            setUser(null)
        }
    }
    const register = async (form: FormData) => {
        const email = form.get("email")?.toString() || "";
        const password = form.get("password")?.toString() || "";

        signIn(email, password)
    }

    return (
        <Context.Provider value={{ user, verifySession, signIn, signOut, register }}>
            {children}
        </Context.Provider>
    )
}

export function useAuth() {
    const context = useContext(Context);
    if (!context) throw new Error("The use of 'useAuth' must be within 'AuthProvider'");
    return context;
}