import { Stack } from "expo-router";

export default function Layout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: "Início" }} />

            <Stack.Screen name="account/[id]/edit" />
            <Stack.Screen name="account/new" options={{ title: "Adicionar Conta" }} />
        </Stack>
    )
}