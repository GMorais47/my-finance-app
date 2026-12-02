import Card from "@/components/card";
import { database } from "@/db";
import { tbAccounts } from "@/db/schema";
import * as Crypto from "expo-crypto";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Page() {
    const router = useRouter();
    const [type, setType] = useState<"WALLET" | "BANK">("BANK");
    const [surname, setSurname] = useState<string>("");
    const [balance, setBalance] = useState<number>(0);

    const onPress = async () => {
        try {

            // Validações

            const account: Account = {
                id: Crypto.randomUUID(),
                type,
                surname,
                balance,
            }

            database.transaction(tx => {
                tx.insert(tbAccounts).values(account).run();
                // gravação da transação!
            });

            Alert.alert("Cadastrado com sucesso!")
            router.back()
        } catch (error) {
            Alert.alert("Não foi possível cadastrar!")
        }
    }
    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? "padding" : "height"} style={{ flex: 1 }}>
            <ScrollView style={{ flex: 1 }} contentContainerStyle={{
                padding: 20
            }}>
                <Card>
                    <View>
                        <Text>Apelido</Text>
                        <TextInput onChangeText={setSurname} value={surname} style={{ borderWidth: 2, borderRadius: 8 }} />
                    </View>
                    <View>
                        <Text>Apelido</Text>
                        <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
                            <TouchableOpacity style={{
                                height: 45,
                                width: 45,
                                borderTopWidth: 2,
                                borderBottomWidth: 2,
                                borderLeftWidth: 2,
                                alignItems: "center",
                                justifyContent: "center",
                                borderTopLeftRadius: 8,
                                borderBottomLeftRadius: 8
                            }}>
                                <Text>-</Text>
                            </TouchableOpacity>
                            <TextInput
                                onChangeText={value => {
                                    const digits = value.replace(/\D/g, "");
                                    const number = Number(digits);

                                    if (!digits || isNaN(number)) {
                                        setBalance(0)
                                        return;
                                    }

                                    setBalance(number / 100)
                                }}
                                value={balance.toLocaleString("pt-br", { style: "currency", currency: "BRL" })}
                                keyboardType="numeric"
                                style={{
                                    flex: 1,
                                    height: 45,
                                    borderTopWidth: 2,
                                    borderBottomWidth: 2,
                                    borderRightWidth: 2,
                                    borderTopRightRadius: 8,
                                    borderBottomRightRadius: 8
                                }}
                            />
                        </View>
                    </View>
                </Card>
                <TouchableOpacity onPress={onPress}>
                    <Text>Cadastrar</Text>
                </TouchableOpacity>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}