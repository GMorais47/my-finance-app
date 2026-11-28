import { ReactNode } from "react";
import { StyleSheet, Text, TextStyle, View, ViewStyle } from "react-native";

interface Props {
    children?: ReactNode,
    style?: {
        conteiner?: ViewStyle,
        title?: TextStyle,
        content?: ViewStyle
    },
    title?: string
}

export default function Group({
    children,
    style: st,
    title
}: Props) {
    return (
        <View style={[style.conteiner, st?.conteiner]}>
            {title && <Text style={[style.title, st?.title]}>{title}</Text>}
            {children && (
                <View style={[style.content, st?.content]}>
                    {children}
                </View>
            )}
        </View>
    )
}

const style = StyleSheet.create({
    conteiner: {
        gap: 6
    },
    title: {
        fontWeight: "bold",
        fontSize: 16,
        lineHeight: 18
    },
    content: {
        gap: 6
    }
})