import { ReactNode } from "react";
import { StyleSheet, TouchableOpacity, ViewStyle } from "react-native";

interface Props {
    children?: ReactNode,
    style?: ViewStyle,
    onPress?: () => void
}

export default function Card({ children, style: st, onPress }: Props) {
    return (
        <TouchableOpacity disabled={!onPress} onPress={onPress} style={[style.conteiner, st]}>
            {children}
        </TouchableOpacity>
    )
}

const style = StyleSheet.create({
    conteiner: {
        backgroundColor: "#fff",
        padding: 8,
        borderRadius: 8
    }
})