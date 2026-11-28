import Card from "@/components/card";
import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, View } from "react-native";

export default function Page() {
    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? "padding" : "height"} style={{ flex: 1 }}>
            <ScrollView style={{ flex: 1 }} contentContainerStyle={{}}>
                <Card>
                    <View>
                        <Text style={{ fontWeight: "700" }}>Apelido</Text>
                        <TextInput style={{ borderWidth: 2, borderRadius: 8 }} />
                    </View>
                </Card>

                <TextInput />
                <TextInput keyboardType="numeric" />
            </ScrollView>
        </KeyboardAvoidingView>
    )
}