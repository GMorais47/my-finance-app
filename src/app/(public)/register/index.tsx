import Card from "@/components/card";
import Input from "@/components/input";
import { useAuth } from "@/contexts/auth";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Page() {
    const { register } = useAuth();
    const router = useRouter();
    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [confPassword, setConfPassword] = useState<string>("");

    const handlerRegister = async () => {
        if (confPassword !== password) {
            Alert.alert("Atenção", "As senhas não correspondem!")
            return;
        }

        const formData = new FormData();

        formData.append("name", name)
        formData.append("email", email)
        formData.append("password", password)

        await register(formData)
    }

    const handlerLogin = () => router.push("/(public)/register")

    return (
        <SafeAreaView style={{ flex: 1, padding: 16, justifyContent: "center" }}>
            <Card style={{ gap: 10 }}>
                <View>
                    <Text>Registra-se!</Text>
                    <Text>Informe suas informações para registrar no sistema!</Text>
                </View>
                <Input title="Nome Completo" value={name} onChangeText={setName} />
                <Input title="E-mail" keyboardType="email-address" value={email} onChangeText={setEmail} />
                <Input title="Senha" secureTextEntry value={password} onChangeText={setPassword} />
                <Input title="Confirmar Senha" secureTextEntry value={confPassword} onChangeText={setConfPassword} />
                <TouchableOpacity onPress={handlerRegister} style={{
                    padding: 8,
                    borderWidth: 2,
                    justifyContent: "center",
                    alignItems: "center"
                }}>
                    <Text>Cadastrar</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handlerLogin} style={{
                    padding: 8,
                    justifyContent: "center",
                    alignItems: "center"
                }}>
                    <Text>Já possui conta? Entrar</Text>
                </TouchableOpacity>
            </Card>
        </SafeAreaView>
    )
}