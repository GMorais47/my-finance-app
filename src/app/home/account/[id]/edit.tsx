import { database } from "@/db";
import { tbAccounts } from "@/db/schema";
import { Account } from "@/types/account";
import { eq } from "drizzle-orm";
import { useFocusEffect, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Page() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const [account, setAccount] = useState<Account | null>(null);
    const [surname, setSurname] = useState<string>("");

    const load = async () => {
        const rows = await database
            .select()
            .from(tbAccounts)
            .where(eq(tbAccounts.id, id))

        if (rows.length === 0) return;

        const acc = rows[0];

        setAccount(Account.fromDB(acc.id, acc.type, acc.surname, acc.balance))
    }

    useFocusEffect(() => { load() })

    useEffect(() => {
        setSurname(account?.getSurname() || "")
    }, [account])

    return (
        <SafeAreaView>
            <Text>{account?.getId()}</Text>
            <Text>{surname}</Text>
        </SafeAreaView>
    )
}