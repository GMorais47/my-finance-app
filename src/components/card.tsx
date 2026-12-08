import { ReactNode } from "react";
import { StyleSheet, TouchableOpacity, ViewStyle } from "react-native";

interface Props {
    children?: ReactNode,
    style?: ViewStyle,
    onPress?: () => void,
    onLongPress?: () => void
}

export default function Card({ children, style: st, onPress, onLongPress }: Props) {

    const disabled = !onPress || !onLongPress;

    return (
        <TouchableOpacity
            // disabled={disabled}
            onPress={onPress}
            onLongPress={onLongPress}
            style={[style.conteiner, st]}>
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