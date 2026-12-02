import Card from "@/components/card";
import Group from "@/components/group";
import { database } from "@/db";
import { tbAccounts } from "@/db/schema";
import { ImperativeRouter, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Image, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";

function AccountsCard({ width, data, router }: { width: number, data: Account, router: ImperativeRouter }) {
    const flagWidth = (width / 2) * 0.4;

    const onPress = () => router.push({
        pathname: "/home/account/[id]",
        params: { id: data.id }
    })

    return (
        <Card onPress={onPress} style={{
            width: width,
            height: width / 1.59,
            justifyContent: "space-between"
        }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <Text style={{ fontWeight: "300", fontSize: 14 }}>{data.type === "WALLET" ? "Carteira" : data.surname}</Text>
                <Image src={
                    data.type === "WALLET" ?
                        "https://cdn-icons-png.flaticon.com/512/583/583985.png" :
                        "https://assets.streamlinehq.com/image/private/w_512,h_512,ar_1/f_auto/v1/icons/1/bank-uew8h0m1kyfics01aed1xa.png/bank-ura4ufdpzvc5kvcpv1ta32.png?_a=DATAiZAAZAA0"
                } style={{ height: flagWidth, width: flagWidth }} />
            </View>
            <Text style={{ fontWeight: "600", fontSize: 16 }}>{data.balance.toLocaleString("pt-br", { style: "currency", currency: "BRL" })}</Text>

        </Card>
    )
}

function CreditCard({ width, surname, flag, invoice }: { width: number, surname: string, flag: string, invoice: number }) {
    const flagWidth = (width / 2) * 0.4;

    return (
        <Card style={{
            width: width,
            height: width / 1.59,
            backgroundColor: "#820AD1",
            justifyContent: "space-between"
        }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                <Text style={{ color: "#fff", fontWeight: "400", fontSize: 10 }}>{surname}</Text>
                <Image
                    src={flag}
                    style={{ height: flagWidth / 1.59, width: flagWidth }} />
            </View>
            <Text style={{ color: "#fff", fontWeight: "400" }}>{invoice.toLocaleString("pt-br", { style: "currency", currency: "BRL" })}</Text>
        </Card>
    )
}

export default function Page() {
    const { width } = useWindowDimensions();
    const router = useRouter();

    const [accounts, setAccounts] = useState<Array<Account>>([])
    const [accountCardWidth, setAccountCardWidth] = useState<number>(0);

    const [creditCard, setCreditCard] = useState<Array<any>>([]);
    const [creditCardWidth, setCreditCardWidth] = useState<number>(0);

    const getAccounts = async () => {
        try {
            const accountsDB = await database.select().from(tbAccounts);
            return accountsDB
        } catch (error) {
            console.error(error)
            return []
        }
    }

    useEffect(() => {

        getAccounts()
            .then(data => {
                setAccounts(data)
                setAccountCardWidth((width - 30 - ((data.length / 2) * 6)) / 2.5)
            })

        setCreditCardWidth((width - 30 - ((creditCard.length / 2) * 6)) / 3.5)
    }, [])

    return (
        <ScrollView contentContainerStyle={{ gap: 10 }}>
            <Card style={style.conteinerProfile}></Card>

            <Group title="Saldo" style={{ conteiner: { marginHorizontal: 15 } }}>
                <Text style={{ fontSize: 30, lineHeight: 28, fontWeight: "bold" }}>
                    {
                        accounts
                            .reduce((prev, { balance }) => prev + balance, 0)
                            .toLocaleString("pt-br", { style: "currency", currency: "BRL" })
                    }
                </Text>
            </Group>

            <Group title="Contas"
                style={{
                    conteiner: { marginHorizontal: 15 },
                    content: { marginHorizontal: -15 }
                }}
            >
                <FlatList
                    horizontal
                    data={
                        accounts
                            .filter(({ type }) => type !== "WALLET")
                    }
                    contentContainerStyle={{ gap: 8, paddingHorizontal: 15 }}
                    showsHorizontalScrollIndicator={false}
                    ListHeaderComponent={() => {
                        const wallet = accounts.find(acc => acc.type === "WALLET")
                        return !wallet ? null : (
                            <AccountsCard
                                width={accountCardWidth}
                                data={wallet}
                                router={router}
                            />
                        )
                    }}
                    renderItem={({ item }) => (
                        <AccountsCard
                            width={accountCardWidth}
                            data={item}
                            router={router}
                        />
                    )}
                    ListFooterComponent={() => (
                        <Card
                            onPress={() => router.push("/home/account/new")}
                            style={{
                                width: accountCardWidth,
                                height: accountCardWidth / 1.59,
                                borderWidth: 2,
                                borderStyle: "dashed",
                                borderColor: "#808080",
                                justifyContent: "center",
                                alignItems: "center"
                            }}>
                            <Text>Adicionar</Text>
                        </Card>
                    )}
                />
            </Group>

            <Group title="Cartões"
                style={{
                    conteiner: { marginHorizontal: 15 },
                    content: { marginHorizontal: -15 }
                }}
            >
                <FlatList
                    horizontal
                    data={creditCard}
                    contentContainerStyle={{ gap: 8, paddingHorizontal: 15 }}
                    showsHorizontalScrollIndicator={false}
                    renderItem={() => (
                        <CreditCard
                            surname="Virtual"
                            invoice={545.68}
                            width={creditCardWidth}
                            flag="https://download.logo.wine/logo/Mastercard/Mastercard-Logo.wine.png"
                        />
                    )}
                    ListFooterComponent={() => (
                        <Card
                            style={{
                                width: creditCardWidth,
                                height: creditCardWidth / 1.59,
                                borderWidth: 2,
                                borderStyle: "dashed",
                                borderColor: "#808080",
                                justifyContent: "center",
                                alignItems: "center"
                            }}>
                            <Text>Adicionar</Text>
                        </Card>
                    )}
                />

                <ScrollView horizontal contentContainerStyle={{
                    paddingHorizontal: 15,
                    gap: 6
                }}>

                </ScrollView>
            </Group>

            <Group title="Estatísticas" style={{
                conteiner: {
                    marginHorizontal: 15
                },
                content: {
                    flexDirection: "row",
                    gap: 6
                }
            }}>
                <Card style={{ flex: 1, gap: 8 }}>
                    <View style={{
                        backgroundColor: "#0bc78a",
                        height: 30,
                        width: 30,
                        borderRadius: 8
                    }} />
                    <Group style={{ title: { fontSize: 14, color: "#808080", fontWeight: "400" } }} title="Receita">
                        <Text style={{ fontSize: 18, lineHeight: 20 }}>
                            {(10250).toLocaleString("pt-br", { style: "currency", currency: "BRL" })}
                        </Text>
                    </Group>
                </Card>
                <Card style={{ flex: 1, gap: 8 }}>
                    <View style={{
                        backgroundColor: "#fe596b",
                        height: 30,
                        width: 30,
                        borderRadius: 8
                    }} />
                    <Group style={{ title: { fontSize: 14, color: "#808080", fontWeight: "400" } }} title="Despesa">
                        <Text style={{ fontSize: 18, lineHeight: 20 }}>
                            {(10250).toLocaleString("pt-br", { style: "currency", currency: "BRL" })}
                        </Text>
                    </Group>
                </Card>
            </Group>

            <Group title="Metas">
                <Card></Card>
            </Group>
        </ScrollView>
    )
}

const style = StyleSheet.create({
    conteinerProfile: {
        marginHorizontal: 20,
        top: 10
    }
})