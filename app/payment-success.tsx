import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PaymentSuccessScreen() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-primary items-center justify-center p-4">
            <View className="w-full max-w-sm bg-surface-light dark:bg-surface-dark rounded-3xl shadow-2xl overflow-hidden">
                {/* Header Section */}
                <View className="pt-10 pb-8 px-6 items-center">
                    <View className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full items-center justify-center mb-6 shadow-sm">
                        <MaterialIcons name="check" size={40} color="#22C55E" />
                    </View>
                    <Text className="text-2xl font-bold text-text-main-light dark:text-text-main-dark mb-2 text-center">
                        Pagamento Efetuado!
                    </Text>
                    <Text className="text-sm text-text-sub-light dark:text-text-sub-dark text-center leading-relaxed px-4">
                        Pagamento Efetuado com Sucesso! Sua transação foi concluída.
                    </Text>
                </View>

                {/* Ticket Cutout */}
                <View className="relative h-8 w-full items-center justify-center">
                    <View className="absolute left-[-16px] top-[-16px] w-8 h-8 rounded-full bg-primary" />
                    <View className="absolute right-[-16px] top-[-16px] w-8 h-8 rounded-full bg-primary" />
                    <View className="w-full h-[1px] border-t border-dashed border-gray-300 dark:border-gray-600 mx-8" />
                </View>

                {/* Details Section */}
                <View className="px-6 pt-4 pb-8">
                    <View className="flex-row justify-between py-3">
                        <Text className="text-sm font-medium text-text-sub-light dark:text-text-sub-dark">Número de Referência</Text>
                        <Text className="text-sm font-bold text-text-main-light dark:text-text-main-dark">00080026971</Text>
                    </View>
                    <View className="flex-row justify-between py-3">
                        <Text className="text-sm font-medium text-text-sub-light dark:text-text-sub-dark">Data do Pagamento</Text>
                        <Text className="text-sm font-semibold text-text-main-light dark:text-text-main-dark text-right">07 Dez 2024, 13:56</Text>
                    </View>
                    <View className="flex-row justify-between py-3">
                        <Text className="text-sm font-medium text-text-sub-light dark:text-text-sub-dark">Nome do Cliente</Text>
                        <Text className="text-sm font-semibold text-text-main-light dark:text-text-main-dark text-right">João da Silva</Text>
                    </View>
                    <View className="flex-row justify-between py-3">
                        <Text className="text-sm font-medium text-text-sub-light dark:text-text-sub-dark">Mesa / Cartão</Text>
                        <Text className="text-sm font-semibold text-text-main-light dark:text-text-main-dark text-right">Mesa 12 / #402</Text>
                    </View>
                    <View className="flex-row justify-between py-3">
                        <Text className="text-sm font-medium text-text-sub-light dark:text-text-sub-dark">Método de Pagamento</Text>
                        <Text className="text-sm font-bold text-red-600 dark:text-red-400">M-Pesa</Text>
                    </View>

                    <View className="h-px bg-gray-200 dark:bg-gray-700 w-full my-4" />

                    <View className="flex-row justify-between items-end mb-8">
                        <Text className="text-base font-medium text-text-sub-light dark:text-text-sub-dark pb-1">Valor Total</Text>
                        <Text className="text-3xl font-bold text-text-main-light dark:text-text-main-dark">1.250 MT</Text>
                    </View>

                    <View className="items-center gap-4">
                        <TouchableOpacity className="flex-row items-center gap-2 py-2 px-4 rounded-lg active:bg-purple-50 dark:active:bg-purple-900/20">
                            <MaterialIcons name="download" size={24} color="#7C3AED" />
                            <Text className="font-semibold text-sm text-primary">Baixar e-recibo</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            className="w-full py-3 items-center"
                            onPress={() => router.push("/home")}
                        >
                            <Text className="text-text-sub-light dark:text-text-sub-dark font-medium text-sm hover:text-text-main-light">
                                Fechar
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}
