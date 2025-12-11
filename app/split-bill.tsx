import React, { useState } from "react";
import { View, Text, TouchableOpacity, TextInput, ScrollView, Image } from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const INITIAL_PEOPLE = [
    { id: "1", name: "Você", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0QQgI889IJPp2iYMe5uiXnbY77QfG093KNje0VMCZGNkzn8r7xZXXyFgqTSVWkyytRL12jx49M4dVrN9a5p8g9kxUpMjXs0MSV1jb_Vcf_p0c7k8g6vVU6fZ61uIx17uPoyISvtxHzWiRsE8hAl3mjAM_gWkfyKmtqucmwRsDwTCFAolPfW6V9U2YfslywfnepcUuLkOWrzDDmCFnwf8bOZqme1OC5bWJt7lFpXgesycDdmGOCVCI9GJ-ILsvKqlQIC6IonSnegw", amount: "100,00", subtitle: "", checked: true },
    { id: "2", name: "Marido ❤️", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAegD7_VsEF8mMIY8DuSWHwQspfu4_Q2eY-4YduIfmQLHNW2T5sDgGYUIw6VsYRx1mvCm1nB7Xz0kn5zxEv-hcjDT2NOk0aaRK0qSD6dTmRcwEiwhHzG1Bc2ENGyEGOUTfSIYev90uJ_7LUAewa9QRXGjpqoLSxsBoahyNYZvtxs4cA3226ykVsV2rMygDvuOT1lPPRqHESSjrOyulAs_HGwQQnoC0E9psNYOoDv5djoPaPHPeHi1oxAywJVHG4Z9rbDWUwSIIN0rM", amount: "50,50", subtitle: "Deve a você", checked: true },
    { id: "3", name: "Mohamad Nazir", initials: "MN", color: "bg-blue-500", amount: "", subtitle: "Deve a você", checked: true },
];

export default function SplitBillScreen() {
    const router = useRouter();
    const [splitType, setSplitType] = useState<"equal" | "custom">("custom");
    const [totalAmount, setTotalAmount] = useState("167,90");
    const [people, setPeople] = useState(INITIAL_PEOPLE);

    const handlePayment = () => {
        router.push("/payment-method");
    };

    const toggleCheck = (id: string) => {
        setPeople(people.map(p => p.id === id ? { ...p, checked: !p.checked } : p));
    };

    return (
        <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
            <View className="flex-1">
                {/* Header */}
                <View className="px-6 pb-6 flex-row items-start gap-4 z-10 pt-2">
                    <TouchableOpacity
                        className="p-2 -ml-2 rounded-full active:bg-gray-100 dark:active:bg-gray-800"
                        onPress={() => router.back()}
                    >
                        <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
                    </TouchableOpacity>
                    <View className="mt-1">
                        <Text className="text-2xl font-bold text-text-main-light dark:text-text-main-dark">
                            Dividir Conta
                        </Text>
                        <Text className="text-sm text-text-sub-light dark:text-text-sub-dark mt-1">
                            Divida a conta e pague apenas a sua parte
                        </Text>
                    </View>
                </View>

                <ScrollView className="flex-1 px-6 pb-32" showsVerticalScrollIndicator={false}>
                    {/* Summary Card */}
                    <View className="bg-surface-light dark:bg-surface-dark rounded-2xl p-4 flex-row items-center gap-4 mb-8 shadow-sm border border-gray-100 dark:border-gray-700">
                        <View className="w-14 h-14 bg-orange-500 rounded-xl items-center justify-center shadow-sm">
                            <Text className="text-white font-bold text-xs">BARISTA</Text>
                        </View>
                        <View className="flex-1 min-w-0">
                            <Text className="font-semibold text-text-main-light dark:text-text-main-dark truncate">
                                Mesa 02
                            </Text>
                            <Text className="text-xs text-text-sub-light dark:text-text-sub-dark mt-1 truncate">
                                7 Dez 2024 | 13:56 | Café Mocha
                            </Text>
                        </View>
                        <View className="items-end shrink-0">
                            <View className="relative w-32 flex-row items-center justify-end">
                                <Text className="text-text-main-light dark:text-text-main-dark font-bold text-lg mr-1">R$</Text>
                                <TextInput
                                    className="bg-transparent border-b border-gray-300 dark:border-gray-600 focus:border-primary px-0 py-1 text-right font-bold text-lg text-text-main-light dark:text-text-main-dark min-w-[80px]"
                                    value={totalAmount}
                                    onChangeText={setTotalAmount}
                                />
                            </View>
                            <TouchableOpacity>
                                <Text className="text-primary text-xs font-semibold mt-1">Ver Conta</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Split Type */}
                    <View className="flex-col gap-4 mb-8">
                        <TouchableOpacity
                            className="flex-row items-center gap-3"
                            onPress={() => setSplitType("equal")}
                        >
                            <View className={`w-6 h-6 rounded-full border-2 items-center justify-center ${splitType === "equal" ? "border-primary bg-white" : "border-gray-300 dark:border-gray-600"}`}>
                                {splitType === "equal" && <View className="w-3 h-3 rounded-full bg-primary" />}
                            </View>
                            <Text className="text-text-sub-light dark:text-text-sub-dark">Dividir igualmente</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            className="flex-row items-center gap-3"
                            onPress={() => setSplitType("custom")}
                        >
                            <View className={`w-6 h-6 rounded-full border-2 items-center justify-center ${splitType === "custom" ? "border-primary bg-background-light" : "border-gray-300 dark:border-gray-600"}`}>
                                {splitType === "custom" && <View className="w-3 h-3 rounded-full bg-primary" />}
                            </View>
                            <Text className="text-text-main-light dark:text-text-main-dark font-medium">
                                Pagar valor personalizado
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* People List */}
                    <View className="space-y-6">
                        {people.map((person) => (
                            <View key={person.id} className="flex-row items-center gap-4">
                                <TouchableOpacity
                                    className={`w-6 h-6 rounded items-center justify-center ${person.checked ? "bg-primary" : "bg-gray-200 dark:bg-gray-700"}`}
                                    onPress={() => toggleCheck(person.id)}
                                >
                                    {person.checked && <MaterialIcons name="check" size={16} color="white" />}
                                </TouchableOpacity>

                                <View className="relative shrink-0">
                                    {person.image ? (
                                        <Image
                                            source={{ uri: person.image }}
                                            className={`w-12 h-12 rounded-full border-2 p-0.5 ${person.id === "1" ? "border-yellow-400" : "border-teal-400"}`}
                                        />
                                    ) : (
                                        <View className={`w-12 h-12 rounded-full flex items-center justify-center border-2 border-blue-400 p-0.5 ${person.color}`}>
                                            <Text className="text-white font-semibold text-sm">{person.initials}</Text>
                                        </View>
                                    )}
                                </View>

                                <View className="flex-1 min-w-0 justify-center h-12">
                                    <Text className="font-semibold text-text-main-light dark:text-text-main-dark leading-tight">
                                        {person.name}
                                    </Text>
                                    {person.subtitle ? (
                                        <Text className="text-xs text-text-sub-light dark:text-text-sub-dark leading-tight">
                                            {person.subtitle}
                                        </Text>
                                    ) : null}
                                </View>

                                <View className="w-28 items-end">
                                    <View className="relative flex-row items-center justify-end w-full">
                                        <Text className="text-text-main-light dark:text-text-main-dark font-medium mr-1">R$</Text>
                                        <TextInput
                                            className="w-full bg-transparent border-b border-gray-200 dark:border-gray-700 focus:border-primary px-0 py-1 text-right font-semibold text-text-main-light dark:text-text-main-dark text-sm"
                                            value={person.amount}
                                            placeholder="Digite o Valor"
                                            placeholderTextColor="#9CA3AF"
                                        />
                                    </View>
                                </View>
                            </View>
                        ))}
                    </View>

                    {/* Remaining */}
                    <View className="flex-row justify-between items-center mt-10">
                        <Text className="font-bold text-red-500">Restante a Pagar</Text>
                        <Text className="font-bold text-red-500">R$ 0,00</Text>
                    </View>
                </ScrollView>

                {/* Footer */}
                <View className="absolute bottom-0 left-0 w-full bg-background-light dark:bg-background-dark p-6 border-t border-gray-100 dark:border-gray-800 flex-row gap-4">
                    <TouchableOpacity className="flex-1 py-3.5 px-4 rounded-xl border border-red-500 items-center justify-center active:bg-red-50">
                        <Text className="text-red-500 font-semibold text-center">Remover Divisão</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        className="flex-1 py-3.5 px-4 rounded-xl bg-primary items-center justify-center shadow-lg shadow-purple-200 active:opacity-90"
                        onPress={handlePayment}
                    >
                        <Text className="text-white font-semibold text-center">Pagar Agora</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}
