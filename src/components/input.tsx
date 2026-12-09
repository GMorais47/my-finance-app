import { Text, TextInput, TextInputProps, View } from "react-native"

interface Props extends TextInputProps {
    title?: string
}

export default function Input({ title, ...props }: Props) {
    return (
        <View>
            {title && (<Text>{title}</Text>)}
            <TextInput
                {...props}
                style={{
                    borderWidth: 2,
                    paddingVertical: 4,
                    paddingHorizontal: 6
                }}
            />
        </View>
    )
}