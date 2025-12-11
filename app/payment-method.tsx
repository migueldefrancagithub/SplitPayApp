import React, { useState } from "react";
import { View, Text, TouchableOpacity, TextInput, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const PAYMENT_METHODS = [
    { id: "mpesa", name: "M-pesa", provider: "Vodacom", color: "bg-red-600", initials: "M" },
    { id: "emola", name: "e-Mola", provider: "Movitel", color: "bg-orange-500", initials: "e" },
    { id: "mkesh", name: "M-Kesh", provider: "Tmcel", color: "bg-yellow-400", initials: "mK" },
];

export default function PaymentMethodScreen() {
    const router = useRouter();
    const [selectedMethod, setSelectedMethod] = useState("mpesa");
    const [phoneNumber, setPhoneNumber] = useState("");

    const handlePay = () => {
        // Simulate payment processing
        setTimeout(() => {
            // Randomly succeed or fail for demo purposes, or just succeed
            const success = true;
            if (success) {
                router.push("/payment-success");
            } else {
                router.push("/payment-failure");
            }
        }, 1000);
    };

    return (
        <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
            <View className="flex-1">
                {/* Header */}
                <View className="px-6 pb-6 flex-row items-center justify-between z-10 pt-2">
                    <TouchableOpacity
                        className="p-2 -ml-2 rounded-full active:bg-gray-100 dark:active:bg-gray-800"
                        onPress={() => router.back()}
                    >
                        <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
                    </TouchableOpacity>
                    <Text className="text-lg font-bold text-text-main-light dark:text-text-main-dark">
                        Método de Pagamento
                    </Text>
                    <View className="w-10" />
                </View>

                <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
                    {/* Summary Card */}
                    <View className="flex-row items-center justify-between p-4 mb-6 bg-surface-light dark:bg-surface-dark rounded-2xl border border-gray-200 dark:border-gray-700">
                        <View className="flex-row items-center gap-3">
                            <View className="w-10 h-10 rounded-full bg-primary/20 items-center justify-center">
                                <Text className="text-primary font-bold text-sm">JS</Text>
                            </View>
                            <View>
                                <Text className="text-xs text-text-sub-light dark:text-text-sub-dark uppercase font-semibold tracking-wide">
                                    Cliente
                                </Text>
                                <Text className="font-bold text-text-main-light dark:text-text-main-dark">
                                    João Silva
                                </Text>
                            </View>
                        </View>
                        <View className="items-end">
                            <Text className="text-xs text-text-sub-light dark:text-text-sub-dark uppercase font-semibold tracking-wide">
                                Valor a Pagar
                            </Text>
                            <Text className="font-bold text-primary text-xl">1.500 MT</Text>
                        </View>
                    </View>

                    {/* Payment Methods */}
                    <View className="space-y-3 mb-6">
                        <Text className="text-xs font-semibold text-text-sub-light dark:text-text-sub-dark uppercase tracking-wider ml-1 mb-2">
                            Escolha a Operadora
                        </Text>
                        {PAYMENT_METHODS.map((method) => (
                            <TouchableOpacity
                                key={method.id}
                                className={`flex-row items-center p-4 border rounded-2xl transition-all ${selectedMethod === method.id
                                        ? "border-primary bg-purple-50 dark:bg-primary/10"
                                        : "border-gray-200 dark:border-gray-700 bg-surface-light dark:bg-surface-dark"
                                    }`}
                                onPress={() => setSelectedMethod(method.id)}
                            >
                                <View className={`w-12 h-8 rounded items-center justify-center shadow-sm mr-4 ${method.color}`}>
                                    <Text className={`font-bold text-xs ${method.id === 'mkesh' ? 'text-black' : 'text-white'}`}>
                                        {method.initials}
                                    </Text>
                                </View>
                                <View className="flex-1">
                                    <Text className="text-sm font-bold text-text-main-light dark:text-text-main-dark">
                                        {method.name}
                                    </Text>
                                    <Text className="text-xs text-text-sub-light dark:text-text-sub-dark mt-0.5">
                                        {method.provider}
                                    </Text>
                                </View>
                                <View className={`w-6 h-6 rounded-full border-2 items-center justify-center ${selectedMethod === method.id
                                        ? "border-primary"
                                        : "border-gray-300 dark:border-gray-600"
                                    }`}>
                                    {selectedMethod === method.id && (
                                        <View className="w-3 h-3 rounded-full bg-primary" />
                                    )}
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Phone Number */}
                    <View className="mb-6">
                        <Text className="block text-sm font-medium text-text-sub-light dark:text-text-sub-dark mb-2 ml-1">
                            Número de Telefone
                        </Text>
                        <View className="relative rounded-2xl shadow-sm">
                            <View className="absolute inset-y-0 left-0 pl-4 flex items-center justify-center pointer-events-none h-full z-10">
                                <Text className="text-text-main-light dark:text-text-main-dark sm:text-sm font-bold opacity-70">
                                    +258
                                </Text>
                            </View>
                            <TextInput
                                className="block w-full pl-14 pr-4 py-4 bg-gray-50 dark:bg-gray-800 border-none rounded-2xl text-text-main-light dark:text-text-main-dark placeholder-gray-400 focus:bg-white dark:focus:bg-gray-800 font-semibold text-base"
                                placeholder="84 123 4567"
                                keyboardType="phone-pad"
                                value={phoneNumber}
                                onChangeText={setPhoneNumber}
                                placeholderTextColor="#9CA3AF"
                            />
                        </View>
                    </View>
                </ScrollView>

                {/* Footer Button */}
                <View className="p-6 pt-0">
                    <TouchableOpacity
                        className="w-full py-4 bg-primary items-center justify-center rounded-2xl shadow-lg shadow-purple-500/20 active:opacity-90"
                        onPress={handlePay}
                    >
                        <Text className="text-white font-semibold text-lg">
                            Pagar sua Conta <Text className="font-bold opacity-90 ml-2">1.500 MT</Text>
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}
