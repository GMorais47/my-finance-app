import AuthProvider, { useAuth } from "@/contexts/auth";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";

function RootNavigator() {
    const { user } = useAuth();
    const segments = useSegments();
    const router = useRouter();

    useEffect(() => {
        const isPublic = segments[0] === "(public)";

        console.warn("Usuário: ", user)
        console.warn("Rota Pública: ", isPublic, segments.join("/"))

        if (!user && !isPublic) {
            router.replace("/(public)/login")
        } else if (user && isPublic) {
            router.replace("/(private)/home")
        }

    }, [user, segments, router])

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(public)" />
            <Stack.Screen name="(private)" />
        </Stack>
    )
}

export default function RootLayout() {
    return (
        <AuthProvider>
            <RootNavigator />
        </AuthProvider>
    )
}