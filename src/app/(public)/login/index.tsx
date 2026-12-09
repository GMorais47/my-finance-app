import Card from "@/components/card";
import Input from "@/components/input";
import { useAuth } from "@/contexts/auth";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Page() {
    const { signIn, verifySession } = useAuth();
    const router = useRouter();
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const handlerSignIn = async () => {
        await signIn(email, password);
    }

    const handlerRegister = () => router.push("/(public)/register");

    useEffect(() => {
        verifySession()
    }, [])

    return (
        <SafeAreaView style={{ flex: 1, padding: 16, justifyContent: "center" }}>
            <Card style={{ gap: 10 }}>
                <View>
                    <Text>Bem-Vindo!</Text>
                    <Text>Informe suas credenciais para entrar no sistema!</Text>
                </View>
                <Input title="E-mail" keyboardType="email-address" value={email} onChangeText={setEmail} />
                <Input title="Senha" secureTextEntry value={password} onChangeText={setPassword} />
                <TouchableOpacity onPress={handlerSignIn} style={{
                    padding: 8,
                    borderWidth: 2,
                    justifyContent: "center",
                    alignItems: "center"
                }}>
                    <Text>Entrar</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handlerRegister} style={{
                    padding: 8,
                    justifyContent: "center",
                    alignItems: "center"
                }}>
                    <Text>Não possui conta? Registra-se</Text>
                </TouchableOpacity>
            </Card>
        </SafeAreaView>
    )
}